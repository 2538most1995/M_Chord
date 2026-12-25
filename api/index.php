<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

const MCHORD_VALID_KEYS = [
  'C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B',
  'Cm', 'C#m', 'Dbm', 'Dm', 'D#m', 'Ebm', 'Em', 'Fm', 'F#m', 'Gbm', 'Gm', 'G#m', 'Abm', 'Am', 'A#m', 'Bbm', 'Bm',
];

function respond(array $payload, int $status = 200): void {
  http_response_code($status);
  echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit();
}

function valid_link(string $url): bool {
  if ($url === '') {
    return true;
  }
  $parts = parse_url($url);
  if (!is_array($parts)) {
    return false;
  }
  $scheme = strtolower($parts['scheme'] ?? '');
  return ($scheme === 'http' || $scheme === 'https')
    && empty($parts['user'])
    && empty($parts['pass'])
    && !empty($parts['host']);
}

function sanitize_song(array $s): array {
  $id = isset($s['id']) && is_string($s['id']) ? trim($s['id']) : '';
  $title = isset($s['title']) && is_string($s['title']) ? trim($s['title']) : '';
  if ($id === '' || !preg_match('/^\w+$/', $id) || strlen($id) > 64) {
    respond(['ok' => false, 'error' => 'Invalid song id'], 400);
  }
  if ($title === '' || mb_strlen($title) > 255) {
    respond(['ok' => false, 'error' => 'Invalid song title'], 400);
  }

  $artist = isset($s['artist']) && is_string($s['artist']) ? trim($s['artist']) : '';
  $singer = isset($s['singer']) && is_string($s['singer']) ? trim($s['singer']) : '';
  $aliases = isset($s['aliases']) && is_string($s['aliases']) ? trim($s['aliases']) : '';
  $chart = isset($s['chart']) && is_string($s['chart']) ? rtrim($s['chart']) : '';
  $link = isset($s['link']) && is_string($s['link']) ? trim($s['link']) : '';
  $key = isset($s['key']) && is_string($s['key']) ? trim($s['key']) : '';
  $cover = isset($s['cover']) && is_int($s['cover']) ? $s['cover'] : (int) ($s['cover'] ?? 0);
  $sheetLoaded = !empty($s['sheetLoaded']) ? 1 : 0;

  if ($cover < 0 || $cover > 24) {
    respond(['ok' => false, 'error' => 'Invalid cover index'], 400);
  }
  if (!valid_link($link)) {
    respond(['ok' => false, 'error' => 'Invalid URL'], 400);
  }
  if ($key !== '' && !in_array($key, MCHORD_VALID_KEYS, true)) {
    respond(['ok' => false, 'error' => 'Invalid key'], 400);
  }

  $groups = [];
  if (isset($s['groups']) && is_array($s['groups'])) {
    foreach ($s['groups'] as $g) {
      if (is_int($g) && $g >= 0 && $g <= 3 && !in_array($g, $groups, true)) {
        $groups[] = $g;
      }
    }
  }

  return [
    'id' => $id,
    'title' => $title,
    'artist' => mb_substr($artist, 0, 255),
    'singer' => mb_substr($singer, 0, 120),
    'aliases' => mb_substr($aliases, 0, 255),
    'groups_json' => json_encode($groups),
    'cover' => $cover,
    'base_key' => $key,
    'chart' => $chart,
    'link' => mb_substr($link, 0, 1024),
    'sheet_loaded' => $sheetLoaded,
  ];
}

function read_collection(PDO $pdo): array {
  $rows = $pdo
    ->query('SELECT * FROM `songs` ORDER BY `sort_order` ASC, `created_at` ASC')
    ->fetchAll();

  $songs = [];
  $favPairs = [];
  $recentPairs = [];
  $targets = [];

  foreach ($rows as $r) {
    $groups = json_decode((string) $r['groups_json'], true);
    if (!is_array($groups)) {
      $groups = [];
    }
    $groups = array_values(
      array_filter(
        array_map('intval', $groups),
        fn($n) => $n >= 0 && $n <= 3,
      ),
    );

    $songs[] = [
      'id' => (string) $r['id'],
      'title' => (string) $r['title'],
      'artist' => (string) $r['artist'],
      'singer' => (string) $r['singer'],
      'aliases' => (string) $r['aliases'],
      'groups' => $groups,
      'cover' => (int) $r['cover'],
      'key' => (string) $r['base_key'],
      'chart' => (string) $r['chart'],
      'link' => (string) $r['link'],
      'sheetLoaded' => (bool) $r['sheet_loaded'],
    ];

    if ((int) $r['is_favorite'] === 1) {
      $favPairs[] = [
        'id' => (string) $r['id'],
        'order' => (int) ($r['favorite_order'] ?? 0),
      ];
    }
    if ($r['last_opened_at'] !== null && (int) $r['last_opened_at'] > 0) {
      $recentPairs[] = [
        'id' => (string) $r['id'],
        'ts' => (int) $r['last_opened_at'],
      ];
    }
    if (
      is_string($r['target_key']) &&
      $r['target_key'] !== '' &&
      in_array($r['target_key'], MCHORD_VALID_KEYS, true)
    ) {
      $targets[(string) $r['id']] = (string) $r['target_key'];
    }
  }

  usort($favPairs, fn($a, $b) => $b['order'] <=> $a['order']);
  usort($recentPairs, fn($a, $b) => $b['ts'] <=> $a['ts']);

  return [
    'ok' => true,
    'source' => 'mysql',
    'songs' => $songs,
    'favorites' => array_column($favPairs, 'id'),
    'recent' => array_column($recentPairs, 'id'),
    'targets' => (object) $targets,
  ];
}

try {
  $pdo = mchord_pdo();
  $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
  $action = $_GET['action'] ?? '';

  if ($method === 'GET') {
    respond(read_collection($pdo));
  }

  if ($method !== 'POST') {
    respond(['ok' => false, 'error' => 'Method not allowed'], 405);
  }

  $raw = file_get_contents('php://input');
  $body = json_decode($raw ?: '{}', true);
  if (!is_array($body)) {
    respond(['ok' => false, 'error' => 'Invalid JSON body'], 400);
  }

  if ($action === 'save_song') {
    if (!isset($body['song']) || !is_array($body['song'])) {
      respond(['ok' => false, 'error' => 'Missing song payload'], 400);
    }
    $s = sanitize_song($body['song']);

    $existing = $pdo->prepare('SELECT `base_key` FROM `songs` WHERE `id` = ?');
    $existing->execute([$s['id']]);
    $prev = $existing->fetch();

    if ($prev) {
      $clearTarget = ((string) $prev['base_key'] !== $s['base_key']);
      $sql = $clearTarget
        ? 'UPDATE `songs` SET `title`=?, `artist`=?, `singer`=?, `aliases`=?, `groups_json`=?, `cover`=?, `base_key`=?, `target_key`="", `chart`=?, `link`=?, `sheet_loaded`=? WHERE `id`=?'
        : 'UPDATE `songs` SET `title`=?, `artist`=?, `singer`=?, `aliases`=?, `groups_json`=?, `cover`=?, `base_key`=?, `chart`=?, `link`=?, `sheet_loaded`=? WHERE `id`=?';
      $stmt = $pdo->prepare($sql);
      $stmt->execute([
        $s['title'],
        $s['artist'],
        $s['singer'],
        $s['aliases'],
        $s['groups_json'],
        $s['cover'],
        $s['base_key'],
        $s['chart'],
        $s['link'],
        $s['sheet_loaded'],
        $s['id'],
      ]);
    } else {
      $nextOrder = (int) $pdo->query('SELECT COALESCE(MAX(`sort_order`), 0) + 1 FROM `songs`')->fetchColumn();
      $stmt = $pdo->prepare(
        'INSERT INTO `songs` (`id`, `sort_order`, `title`, `artist`, `singer`, `aliases`, `groups_json`, `cover`, `base_key`, `target_key`, `chart`, `link`, `sheet_loaded`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, "", ?, ?, ?)',
      );
      $stmt->execute([
        $s['id'],
        $nextOrder,
        $s['title'],
        $s['artist'],
        $s['singer'],
        $s['aliases'],
        $s['groups_json'],
        $s['cover'],
        $s['base_key'],
        $s['chart'],
        $s['link'],
        $s['sheet_loaded'],
      ]);
    }
    respond(['ok' => true]);
  }

  if ($action === 'delete_song') {
    $id = isset($body['id']) && is_string($body['id']) ? trim($body['id']) : '';
    if ($id === '' || !preg_match('/^\w+$/', $id)) {
      respond(['ok' => false, 'error' => 'Invalid song id'], 400);
    }
    $stmt = $pdo->prepare('DELETE FROM `songs` WHERE `id` = ?');
    $stmt->execute([$id]);
    respond(['ok' => true]);
  }

  if ($action === 'set_target') {
    $id = isset($body['id']) && is_string($body['id']) ? trim($body['id']) : '';
    $key = isset($body['key']) && is_string($body['key']) ? trim($body['key']) : '';
    if ($id === '' || !preg_match('/^\w+$/', $id)) {
      respond(['ok' => false, 'error' => 'Invalid song id'], 400);
    }
    if ($key !== '' && !in_array($key, MCHORD_VALID_KEYS, true)) {
      respond(['ok' => false, 'error' => 'Invalid target key'], 400);
    }
    $stmt = $pdo->prepare('UPDATE `songs` SET `target_key` = ? WHERE `id` = ?');
    $stmt->execute([$key, $id]);
    respond(['ok' => true]);
  }

  if ($action === 'toggle_favorite') {
    $id = isset($body['id']) && is_string($body['id']) ? trim($body['id']) : '';
    $liked = !empty($body['liked']) ? 1 : 0;
    if ($id === '' || !preg_match('/^\w+$/', $id)) {
      respond(['ok' => false, 'error' => 'Invalid song id'], 400);
    }
    $orderVal = $liked ? (int) round(microtime(true) * 1000) : null;
    $stmt = $pdo->prepare('UPDATE `songs` SET `is_favorite` = ?, `favorite_order` = ? WHERE `id` = ?');
    $stmt->execute([$liked, $orderVal, $id]);
    respond(['ok' => true]);
  }

  if ($action === 'mark_recent') {
    $id = isset($body['id']) && is_string($body['id']) ? trim($body['id']) : '';
    if ($id === '' || !preg_match('/^\w+$/', $id)) {
      respond(['ok' => false, 'error' => 'Invalid song id'], 400);
    }
    $ts = (int) round(microtime(true) * 1000);
    $stmt = $pdo->prepare('UPDATE `songs` SET `last_opened_at` = ? WHERE `id` = ?');
    $stmt->execute([$ts, $id]);
    respond(['ok' => true]);
  }

  if ($action === 'replace_all') {
    if (!isset($body['songs']) || !is_array($body['songs'])) {
      respond(['ok' => false, 'error' => 'Missing songs array'], 400);
    }
    $favorites = isset($body['favorites']) && is_array($body['favorites']) ? $body['favorites'] : [];
    $recent = isset($body['recent']) && is_array($body['recent']) ? $body['recent'] : [];
    $targets = isset($body['targets']) && is_array($body['targets']) ? $body['targets'] : [];

    $sanitized = [];
    $seen = [];
    foreach ($body['songs'] as $item) {
      if (!is_array($item)) {
        respond(['ok' => false, 'error' => 'Malformed song row'], 400);
      }
      $s = sanitize_song($item);
      if (isset($seen[$s['id']])) {
        respond(['ok' => false, 'error' => 'Duplicate song id'], 400);
      }
      $seen[$s['id']] = true;
      $sanitized[] = $s;
    }

    $favRank = [];
    $favTotal = count($favorites);
    foreach ($favorites as $idx => $fid) {
      if (is_string($fid) && !isset($favRank[$fid])) {
        $favRank[$fid] = $favTotal - $idx;
      }
    }

    $recentRank = [];
    $recTotal = count($recent);
    foreach ($recent as $idx => $rid) {
      if (is_string($rid) && !isset($recentRank[$rid])) {
        $recentRank[$rid] = $recTotal - $idx;
      }
    }

    $pdo->beginTransaction();
    try {
      $pdo->exec('DELETE FROM `songs`');
      $stmt = $pdo->prepare(
        'INSERT INTO `songs` (`id`, `sort_order`, `title`, `artist`, `singer`, `aliases`, `groups_json`, `cover`, `base_key`, `target_key`, `chart`, `link`, `sheet_loaded`, `is_favorite`, `favorite_order`, `last_opened_at`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      );
      foreach ($sanitized as $idx => $s) {
        $id = $s['id'];
        $tKey = isset($targets[$id]) && is_string($targets[$id]) && in_array($targets[$id], MCHORD_VALID_KEYS, true)
          ? $targets[$id]
          : '';
        $isFav = isset($favRank[$id]) ? 1 : 0;
        $fOrd = $favRank[$id] ?? null;
        $rTs = $recentRank[$id] ?? null;
        $stmt->execute([
          $id,
          $idx + 1,
          $s['title'],
          $s['artist'],
          $s['singer'],
          $s['aliases'],
          $s['groups_json'],
          $s['cover'],
          $s['base_key'],
          $tKey,
          $s['chart'],
          $s['link'],
          $s['sheet_loaded'],
          $isFav,
          $fOrd,
          $rTs,
        ]);
      }
      $pdo->commit();
    } catch (Throwable $e) {
      $pdo->rollBack();
      throw $e;
    }

    respond(['ok' => true, 'count' => count($sanitized)]);
  }

  respond(['ok' => false, 'error' => 'Unknown action'], 400);
} catch (Throwable $e) {
  respond(['ok' => false, 'error' => 'Database error: ' . $e->getMessage()], 500);
}
