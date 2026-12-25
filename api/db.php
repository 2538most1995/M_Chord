<?php
declare(strict_types=1);

function mchord_pdo(): PDO {
  static $pdo = null;
  if ($pdo instanceof PDO) {
    return $pdo;
  }

  $cfg = require __DIR__ . '/config.php';
  $dsn = sprintf(
    'mysql:host=%s;port=%s;dbname=%s;charset=%s',
    $cfg['host'],
    $cfg['port'],
    $cfg['name'],
    $cfg['charset'] ?? 'utf8mb4',
  );

  $pdo = new PDO($dsn, (string) $cfg['user'], (string) $cfg['pass'], [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
  ]);
  $pdo->exec("SET NAMES utf8mb4");

  mchord_ensure_schema($pdo);
  return $pdo;
}

function mchord_ensure_schema(PDO $pdo): void {
  $pdo->exec("
    CREATE TABLE IF NOT EXISTS `categories` (
      `id` TINYINT UNSIGNED NOT NULL PRIMARY KEY,
      `name` VARCHAR(100) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  ");
  $pdo->exec("
    CREATE TABLE IF NOT EXISTS `songs` (
      `id` VARCHAR(64) NOT NULL PRIMARY KEY,
      `sort_order` INT NOT NULL DEFAULT 0,
      `title` VARCHAR(255) NOT NULL,
      `artist` VARCHAR(255) NOT NULL DEFAULT '',
      `singer` VARCHAR(120) NOT NULL DEFAULT '',
      `aliases` VARCHAR(255) NOT NULL DEFAULT '',
      `groups_json` VARCHAR(64) NOT NULL DEFAULT '[]',
      `cover` TINYINT UNSIGNED NOT NULL DEFAULT 0,
      `base_key` VARCHAR(16) NOT NULL DEFAULT '',
      `target_key` VARCHAR(16) NOT NULL DEFAULT '',
      `chart` MEDIUMTEXT NOT NULL,
      `link` VARCHAR(1024) NOT NULL DEFAULT '',
      `sheet_loaded` TINYINT(1) NOT NULL DEFAULT 1,
      `is_favorite` TINYINT(1) NOT NULL DEFAULT 0,
      `favorite_order` BIGINT UNSIGNED DEFAULT NULL,
      `last_opened_at` BIGINT UNSIGNED DEFAULT NULL,
      `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      KEY `idx_sort_order` (`sort_order`),
      KEY `idx_favorite` (`is_favorite`, `favorite_order`),
      KEY `idx_last_opened` (`last_opened_at`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  ");
}
