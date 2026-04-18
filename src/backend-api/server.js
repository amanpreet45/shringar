require('dotenv').config();
const express = require('express');
const initSqlJs = require('sql.js');
const crypto = require('crypto');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { notifyEmailVerification, notifyPasswordReset } = require('./emailService');

const app = express();
app.use(cors());
app.use(express.json());

let db = null;
const SALT = 'simrans_vastra_salt_2025';
const dbPath = path.join(__dirname, 'shringar.db');

initSqlJs().then(SQL => {
  try {
    const filebuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(filebuffer);
  } catch (e) {
    db = new SQL.Database();
    db.run(`CREATE TABLE users (
      id INTEGER PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      email_verified BOOLEAN DEFAULT 0,
      verification_token TEXT,
      verification_token_expires DATETIME,
      reset_token TEXT,
      reset_token_expires DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    saveDb();
  }

  function saveDb() {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return typeof email === 'string' && regex.test(email);
  }

  function validatePassword(password) {
    return typeof password === 'string' && password.length >= 8 && password.length <= 128;
  }

  app.post('/api/auth/register', (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ error: 'Password must be 8-128 characters' });
    }

    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({ error: 'Password must include uppercase letters' });
    }

    if (!/[0-9]/.test(password)) {
      return res.status(400).json({ error: 'Password must include numbers' });
    }

    const hash = crypto.createHash('sha256').update(password + (process.env.PASSWORD_SALT || SALT)).digest('hex');
    const verificationToken = uuidv4();
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    try {
      db.run(
        'INSERT INTO users (email, password_hash, email_verified, verification_token, verification_token_expires) VALUES (?, ?, ?, ?, ?)',
        [email, hash, false, verificationToken, verificationExpires]
      );
      saveDb();

      const result = db.exec('SELECT last_insert_rowid() AS id');
      const userId = result[0]?.values?.[0]?.[0];

      notifyEmailVerification(email, verificationToken).catch(err => {
        console.error('Email send error:', err.message);
      });

      console.log(`✅ User registered: ${email}`);

      res.json({
        success: true,
        userId: String(userId),
        email,
        message: 'Account created! Check your email to verify.'
      });
    } catch (err) {
      res.status(400).json({ error: 'Email already registered' });
    }
  });

  app.post('/api/auth/verify-email', (req, res) => {
    const token = req.body.token || '';

    if (!token) {
      return res.status(400).json({ error: 'Token required' });
    }

    try {
      const stmt = db.prepare('SELECT id, email FROM users WHERE verification_token = ?');
      stmt.bind([token]);
      if (!stmt.step()) {
        return res.status(401).json({ error: 'Invalid token' });
      }
      const row = stmt.getAsObject();
      stmt.free();

      db.run('UPDATE users SET email_verified = 1, verification_token = NULL WHERE id = ?', [row.id]);
      saveDb();

      console.log(`✅ Email verified: ${row.email}`);

      res.json({ success: true, message: 'Email verified! You can now log in.' });
    } catch (err) {
      res.status(401).json({ error: 'Verification failed' });
    }
  });

  app.post('/api/auth/login', (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const hash = crypto.createHash('sha256').update(password + (process.env.PASSWORD_SALT || SALT)).digest('hex');

    try {
      const stmt = db.prepare('SELECT id, email, email_verified FROM users WHERE email = ? AND password_hash = ?');
      stmt.bind([email, hash]);
      if (!stmt.step()) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const row = stmt.getAsObject();
      stmt.free();

      if (!row.email_verified) {
        return res.status(401).json({ error: 'Email not verified' });
      }

      const token = `${row.id}.${crypto.randomBytes(32).toString('hex')}`;
      console.log(`✅ Login: ${email}`);

      res.json({ success: true, userId: String(row.id), token, email: row.email });
    } catch (err) {
      res.status(401).json({ error: 'Login failed' });
    }
  });

  app.post('/api/auth/forgot-password', (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();

    if (!email) {
      return res.status(400).json({ error: 'Email required' });
    }

    try {
      const stmt = db.prepare('SELECT id FROM users WHERE email = ?');
      stmt.bind([email]);
      if (!stmt.step()) {
        return res.json({ success: true, message: 'If email exists, reset link sent' });
      }
      const row = stmt.getAsObject();
      stmt.free();

      const resetToken = uuidv4();
      const resetExpires = new Date(Date.now() + 60 * 60 * 1000).toISOString();

      db.run('UPDATE users SET reset_token = ?, reset_token_expires = ? WHERE id = ?', [resetToken, resetExpires, row.id]);
      saveDb();

      notifyPasswordReset(email, resetToken).catch(err => {
        console.error('Email send error:', err.message);
      });

      console.log(`✅ Reset link sent: ${email}`);

      res.json({ success: true, message: 'If email exists, reset link sent' });
    } catch (err) {
      res.json({ success: true, message: 'If email exists, reset link sent' });
    }
  });

  app.post('/api/auth/reset-password', (req, res) => {
    const token = req.body.token || '';
    const password = req.body.password || '';

    if (!token || !password) {
      return res.status(400).json({ error: 'Token and password required' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ error: 'Password invalid' });
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      return res.status(400).json({ error: 'Password requirements not met' });
    }

    try {
      const stmt = db.prepare('SELECT id FROM users WHERE reset_token = ?');
      stmt.bind([token]);
      if (!stmt.step()) {
        return res.status(401).json({ error: 'Invalid token' });
      }
      const row = stmt.getAsObject();
      stmt.free();

      const hash = crypto.createHash('sha256').update(password + (process.env.PASSWORD_SALT || SALT)).digest('hex');
      db.run('UPDATE users SET password_hash = ?, reset_token = NULL WHERE id = ?', [hash, row.id]);
      saveDb();

      console.log(`✅ Password reset`);

      res.json({ success: true, message: 'Password reset! Log in now.' });
    } catch (err) {
      res.status(401).json({ error: 'Reset failed' });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    res.json({ success: true });
  });

  app.post('/api/payments/order', (req, res) => {
    const amount = Number(req.body.amount || 0);
    if (amount <= 0) return res.status(400).json({ error: 'Valid amount required' });

    res.json({
      success: true,
      id: `order_${crypto.randomBytes(8).toString('hex')}`,
      amount: Math.round(amount * 100),
      currency: 'INR'
    });
  });

  app.post('/api/payments/verify', (req, res) => {
    res.json({ success: true });
  });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`✅ Server on port ${PORT}`));
});