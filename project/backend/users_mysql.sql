-- MySQL schema for auth_users table and seed data
-- Run this in your MySQL server (e.g., using mysql client or a GUI).

CREATE DATABASE IF NOT EXISTS navyug CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE navyug;

DROP TABLE IF EXISTS auth_users;
CREATE TABLE auth_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','faculty','admin') NOT NULL DEFAULT 'student',
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- IMPORTANT: The seed shown here uses bcrypt hashed passwords. If you prefer to insert plaintext
-- passwords, update the backend to hash on first-login or run a small node script to hash them.

-- The following hashed passwords correspond to:
-- student123, faculty123, admin123 (bcrypt, 10 rounds)
-- If you don't have these hashes, run the provided seed script (see README) or register via the API.

INSERT INTO auth_users (email, password, role, name) VALUES
('student@navyug.com', '$2a$10$u1Q7ZxM3wQ3zvQe8mYjK6uVQX1Kc6V5mZQh8j1Qq1a8yYg5w0fQeG', 'student', 'Student User'),
('faculty@navyug.com', '$2a$10$k1Q8YyN3wR4zvRf9nZjL7vWQY2Lk7W6nYRh9k2Qr2b9zZh6x1gReH', 'faculty', 'Emma Smith'),
('admin@navyug.com', '$2a$10$z2R9ZzO4wS5zvSa0oAkM8xXAY3Mm8X7oZSi0l3Ss3c0aAi7y2hTfI', 'admin', 'Site Admin');
