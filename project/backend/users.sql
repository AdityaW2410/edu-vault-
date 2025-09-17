-- users.sql
-- PostgreSQL schema and seed data for Smart Student Hub
-- This file creates a users table (central auth), plus student and teacher profiles.
-- It uses the pgcrypto extension to store password hashes with crypt().

-- Enable pgcrypto (run as a superuser)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Auth users table
CREATE TABLE IF NOT EXISTS auth_users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL, -- stored as crypt('password', gen_salt('bf'))
  role TEXT NOT NULL CHECK (role IN ('student','faculty','admin')),
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Student profile table
CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES auth_users(id) ON DELETE CASCADE,
  roll_number TEXT UNIQUE,
  department TEXT,
  year INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Teacher profile table
CREATE TABLE IF NOT EXISTS teachers (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES auth_users(id) ON DELETE CASCADE,
  employee_id TEXT UNIQUE,
  department TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Seed users (password = 'student123', 'faculty123', 'admin123')
INSERT INTO auth_users (email, password, role, name)
VALUES
  ('student@navyug.com', crypt('student123', gen_salt('bf')), 'student', 'Student User'),
  ('faculty@navyug.com', crypt('faculty123', gen_salt('bf')), 'faculty', 'Emma Smith'),
  ('admin@navyug.com', crypt('admin123', gen_salt('bf')), 'admin', 'Site Admin')
ON CONFLICT (email) DO NOTHING;

-- Link profiles to the created users
WITH u AS (
  SELECT id, email FROM auth_users WHERE email IN ('student@navyug.com','faculty@navyug.com')
)
INSERT INTO students (user_id, roll_number, department, year)
SELECT u.id, 'S2025-001', 'Computer Science', 2 FROM u WHERE u.email='student@navyug.com'
ON CONFLICT DO NOTHING;

INSERT INTO teachers (user_id, employee_id, department)
SELECT u.id, 'E1001', 'Computer Science' FROM u WHERE u.email='faculty@navyug.com'
ON CONFLICT DO NOTHING;

-- Useful queries
-- Authenticate user (example in SQL):
-- SELECT id, email, role, name FROM auth_users WHERE email = 'student@navyug.com' AND password = crypt('student123', password);

-- Register new user (example):
-- INSERT INTO auth_users (email, password, role, name) VALUES ('new@navyug.com', crypt('pass123', gen_salt('bf')), 'student', 'New Student');

-- Get student profile by user id:
-- SELECT a.id, a.email, a.name, s.roll_number, s.department, s.year FROM auth_users a JOIN students s ON a.id = s.user_id WHERE a.id = $1;

-- Get teacher profile by user id:
-- SELECT a.id, a.email, a.name, t.employee_id, t.department FROM auth_users a JOIN teachers t ON a.id = t.user_id WHERE a.id = $1;
