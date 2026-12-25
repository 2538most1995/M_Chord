import { mkdirSync, writeFileSync } from "node:fs";
import { categories, initial } from "../client/library.ts";

function sqlStr(value) {
  return (
    "'" +
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/\r/g, "\\r")
      .replace(/\n/g, "\\n")
      .replace(/\0/g, "") +
    "'"
  );
}

const lines = [
  "-- MChord MySQL Database Schema & Initial 104-Song Seed",
  "-- Compatible with MySQL 5.7+, MySQL 8.0+, and MariaDB 10.3+",
  "-- Safe to re-import: uses CREATE TABLE IF NOT EXISTS and INSERT IGNORE",
  "-- so existing songs, keys, edits, and favorites are NEVER overwritten.",
  "-- Create and select your target database first (e.g. mchord_db) in phpMyAdmin",
  "-- or pass the database name to the mysql CLI before importing this file.",
  "",
  "SET NAMES utf8mb4;",
  "SET time_zone = '+07:00';",
  "",
  "CREATE TABLE IF NOT EXISTS `categories` (",
  "  `id` TINYINT UNSIGNED NOT NULL PRIMARY KEY,",
  "  `name` VARCHAR(100) NOT NULL",
  ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;",
  "",
  "CREATE TABLE IF NOT EXISTS `songs` (",
  "  `id` VARCHAR(64) NOT NULL PRIMARY KEY,",
  "  `sort_order` INT NOT NULL DEFAULT 0,",
  "  `title` VARCHAR(255) NOT NULL,",
  "  `artist` VARCHAR(255) NOT NULL DEFAULT '',",
  "  `singer` VARCHAR(120) NOT NULL DEFAULT '',",
  "  `aliases` VARCHAR(255) NOT NULL DEFAULT '',",
  "  `groups_json` VARCHAR(64) NOT NULL DEFAULT '[]',",
  "  `cover` TINYINT UNSIGNED NOT NULL DEFAULT 0,",
  "  `base_key` VARCHAR(16) NOT NULL DEFAULT '',",
  "  `target_key` VARCHAR(16) NOT NULL DEFAULT '',",
  "  `chart` MEDIUMTEXT NOT NULL,",
  "  `link` VARCHAR(1024) NOT NULL DEFAULT '',",
  "  `sheet_loaded` TINYINT(1) NOT NULL DEFAULT 1,",
  "  `is_favorite` TINYINT(1) NOT NULL DEFAULT 0,",
  "  `favorite_order` BIGINT UNSIGNED DEFAULT NULL,",
  "  `last_opened_at` BIGINT UNSIGNED DEFAULT NULL,",
  "  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,",
  "  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,",
  "  KEY `idx_sort_order` (`sort_order`),",
  "  KEY `idx_favorite` (`is_favorite`, `favorite_order`),",
  "  KEY `idx_last_opened` (`last_opened_at`)",
  ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;",
  "",
  "INSERT IGNORE INTO `categories` (`id`, `name`) VALUES",
  categories.map((name, i) => `  (${i}, ${sqlStr(name)})`).join(",\n") + ";",
  "",
  "INSERT IGNORE INTO `songs` (`id`, `sort_order`, `title`, `artist`, `singer`, `aliases`, `groups_json`, `cover`, `base_key`, `target_key`, `chart`, `link`, `sheet_loaded`) VALUES",
  initial
    .map(
      (s, idx) =>
        `  (${[
          sqlStr(s.id),
          idx + 1,
          sqlStr(s.title),
          sqlStr(s.artist),
          sqlStr(s.singer),
          sqlStr(s.aliases),
          sqlStr(JSON.stringify(s.groups)),
          s.cover,
          sqlStr(s.key),
          sqlStr(""),
          sqlStr(s.chart),
          sqlStr(s.link),
          s.sheetLoaded ? 1 : 0,
        ].join(", ")})`,
    )
    .join(",\n") + ";",
  "",
];

mkdirSync("database", { recursive: true });
writeFileSync("database/mchord.sql", lines.join("\n"), "utf8");
console.log(`Generated database/mchord.sql with ${initial.length} songs.`);
