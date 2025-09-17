import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'navyug_secret_key';

app.use(cors());
app.use(bodyParser.json());

// MySQL pool - supports connection string in DATABASE_URL or separate vars
let pool = null;
let dbAvailable = false;

async function initPool() {
  try {
    if (process.env.DATABASE_URL) {
      pool = await mysql.createPool(process.env.DATABASE_URL);
    } else {
      pool = await mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'navyug',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });
    }
    await pool.query('SELECT 1');
    dbAvailable = true;
    console.log('Connected to MySQL database');
  } catch (err) {
    dbAvailable = false;
    console.warn('Could not connect to MySQL, falling back to in-memory users. Error:', err.code || err.message);
  }
}

// Fallback in-memory users (only used when DB is unreachable)
const fallbackUsers = [
  { id: 1, email: 'student@navyug.com', password: bcrypt.hashSync('student123', 10), role: 'student', name: 'Student User' },
  { id: 2, email: 'faculty@navyug.com', password: bcrypt.hashSync('faculty123', 10), role: 'faculty', name: 'Emma Smith' },
  { id: 3, email: 'admin@navyug.com', password: bcrypt.hashSync('admin123', 10), role: 'admin', name: 'Site Admin' }
];

initPool();

async function findUserByEmailAndRole(email, role) {
  if (!dbAvailable) {
    return fallbackUsers.find(u => u.email === email && u.role === role) || null;
  }
  const [rows] = await pool.query('SELECT id, email, password, role, name FROM auth_users WHERE email=? AND role=? LIMIT 1', [email, role]);
  return rows[0] || null;
}

async function findUserByEmail(email) {
  if (!dbAvailable) return fallbackUsers.find(u => u.email === email) || null;
  const [rows] = await pool.query('SELECT id, email, password, role, name FROM auth_users WHERE email=? LIMIT 1', [email]);
  return rows[0] || null;
}

async function createUser(email, hashedPassword, role, name) {
  if (!dbAvailable) {
    const exists = fallbackUsers.find(u => u.email === email);
    if (exists) return null;
    const id = fallbackUsers.length + 1;
    const nu = { id, email, password: hashedPassword, role, name };
    fallbackUsers.push(nu);
    return { id, email: nu.email, role: nu.role, name: nu.name };
  }
  const [result] = await pool.execute('INSERT INTO auth_users (email, password, role, name) VALUES (?,?,?,?)', [email, hashedPassword, role, name]);
  return { id: result.insertId, email, role, name };
}

app.post('/api/login', async (req, res) => {
  const { email, password, role } = req.body;
  console.log('Login attempt:', { email, role });
  try {
    const user = await findUserByEmailAndRole(email, role);
    if (!user) {
      console.log('Login failed (no user) for:', { email, role });
      return res.status(401).json({ message: 'Invalid credentials or role' });
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      console.log('Login failed (bad password) for:', { email, role });
      return res.status(401).json({ message: 'Invalid credentials or role' });
    }
    console.log('Login success for:', { email, role, name: user.name });
    const token = jwt.sign({ email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '2h' });
    res.json({ token, user: { email: user.email, role: user.role, name: user.name } });
  } catch (err) {
    console.error('Login error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/register', async (req, res) => {
  const { email, password, role, name } = req.body;
  if (!email || !password || !role || !name) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  try {
    const exists = await findUserByEmail(email);
    if (exists) {
      return res.status(409).json({ message: 'User with this email already exists' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const created = await createUser(email, hashed, role, name);
    const token = jwt.sign({ email: created.email, role: created.role, name: created.name }, JWT_SECRET, { expiresIn: '2h' });
    res.status(201).json({ token, user: { email: created.email, role: created.role, name: created.name } });
  } catch (err) {
    console.error('Register error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/profile', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ user: decoded });
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
