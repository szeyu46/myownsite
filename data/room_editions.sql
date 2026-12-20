CREATE TABLE IF NOT EXISTS room_editions (
  revision INTEGER PRIMARY KEY AUTOINCREMENT,
  written TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  content TEXT NOT NULL
);
INSERT INTO room_editions (revision, written, content) VALUES (1, '2026-12-19 13:01:57', '{}');
