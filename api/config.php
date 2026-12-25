<?php
declare(strict_types=1);

// Database configuration for MChord.
// For production servers, copy api/config.example.php to api/config.local.php
// and fill in your MySQL credentials there. api/config.local.php is gitignored
// so future git pulls / code updates will NEVER overwrite your DB settings.
$hostHeader = $_SERVER['HTTP_HOST'] ?? 'localhost';
$isLocal =
  PHP_SAPI === 'cli' ||
  preg_match('/^(?:localhost|127\.0\.0\.1)(?::\d+)?$/i', $hostHeader) === 1;

$defaults = [
  'host' => getenv('MCHORD_DB_HOST') ?: ($isLocal ? '127.0.0.1' : 'localhost'),
  'port' => getenv('MCHORD_DB_PORT') ?: ($isLocal ? '8889' : '3306'),
  'name' => getenv('MCHORD_DB_NAME') ?: 'mchord_db',
  'user' => getenv('MCHORD_DB_USER') ?: ($isLocal ? 'root' : 'YOUR_DB_USER'),
  'pass' => getenv('MCHORD_DB_PASS') ?: ($isLocal ? 'root' : 'YOUR_DB_PASS'),
  'charset' => 'utf8mb4',
];

$localFile = __DIR__ . '/config.local.php';
if (is_file($localFile)) {
  $local = require $localFile;
  if (is_array($local)) {
    return array_merge($defaults, $local);
  }
}

return $defaults;
