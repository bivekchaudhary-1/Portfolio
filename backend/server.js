require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Route imports
const contactRoute = require('./routes/contact');
const portfolioRoute = require('./routes/portfolio');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3000'],
  methods: ['GET', 'POST'],
}));
app.use(express.json());

// ── API Routes ──────────────────────────────────────────
app.use('/api/contact', contactRoute);
app.use('/api/portfolio', portfolioRoute);

// ── Health check ────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Portfolio API is running' });
});

// ── 404 for unknown API routes ──────────────────────────
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});

// ── Start ───────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Backend API running at http://localhost:${PORT}`);
  console.log(`   → GET  http://localhost:${PORT}/api/portfolio`);
  console.log(`   → POST http://localhost:${PORT}/api/contact`);
  console.log(`   → GET  http://localhost:${PORT}/api/health`);
});
