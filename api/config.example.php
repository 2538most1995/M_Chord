<?php
declare(strict_types=1);

// 1. Copy this file ONCE to api/config.local.php on your server.
// 2. Fill in your MySQL database name, username, and password below.
// 3. api/config.local.php is ignored by Git and blocked from HTTP access by .htaccess,
//    so future `git pull` or code updates will NEVER overwrite your credentials.
return [
  'host' => 'localhost',
  'port' => '3306',
  'name' => 'mchord_db',
  'user' => 'YOUR_DB_USER',
  'pass' => 'YOUR_DB_PASS',
  'charset' => 'utf8mb4',
];
