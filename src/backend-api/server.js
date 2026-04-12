const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const Database = require('better-sqlite3');
require('dotenv').config();

const app = express();
app.use(cors({
  origin: ["http://34.44.150.83:5173", "http://localhost:5173", "http://localhost:3000"],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
const db = new Database('./shringar.db');
db.pragma('journal_mode = WAL');

// Create users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

const payments = new Map();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Payment order creation
app.post('/api/payments/order', async (req, res) => {
  try {
    const { amount, currency = 'INR' } = req.body;
    const Razorpay = require('razorpay');
    
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency,
      receipt: `receipt_${Date.now()}`
    });

    console.log('✅ Order created:', order.id);
    res.json(order);
  } catch (error) {
    console.error('Order creation error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Payment verification
app.post('/api/payments/verify', (req, res) => {
  try {
    const { orderId, paymentId, signature } = req.body;
    const secret = process.env.RAZORPAY_KEY_SECRET;

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    if (expectedSignature === signature) {
      payments.set(orderId, { orderId, paymentId, verified: true });
      console.log('✅ Payment verified:', orderId);
      res.json({ success: true, orderId, paymentId });
    } else {
      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get payment status
app.get('/api/payments/:orderId', (req, res) => {
  const payment = payments.get(req.params.orderId);
  res.json(payment ? { success: true, payment } : { success: false });
});

// ===== AUTHENTICATION ENDPOINTS =====

function hashPassword(password) {
  return crypto
    .createHash('sha256')
    .update(password + 'simrans_vastra_salt_2025')
    .digest('hex');
}

// Register
app.post('/api/auth/register', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const hashedPassword = hashPassword(password);
    const stmt = db.prepare(
      'INSERT INTO users (email, password_hash, created_at) VALUES (?, ?, ?)'
    );
    const result = stmt.run(email, hashedPassword, new Date().toISOString());

    const token = crypto.randomBytes(32).toString('hex');

    res.json({ token, userId: result.lastInsertRowid, email });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  try {
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const hashedPassword = hashPassword(password);

    if (user.password_hash !== hashedPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = crypto.randomBytes(32).toString('hex');

    res.json({ token, userId: user.id, email: user.email });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('\n✅ Simrans Vastra Backend API running on http://localhost:' + PORT);
  console.log('✅ Auth endpoints ready\n');
});
