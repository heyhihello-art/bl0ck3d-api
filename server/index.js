const express = require('express');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 8333;

app.use(compression());
app.use(express.json());

// Rate limiter (example implementation)
const rateLimit = {};
app.use((req, res, next) => {
  const ip = req.ip;
  const now = Date.now();
  if (!rateLimit[ip]) rateLimit[ip] = [];
  rateLimit[ip] = rateLimit[ip].filter(t => now - t < 60000);
  if (rateLimit[ip].length >= 60) {
    if (rateLimit[ip].length >= 80) {
      return res.status(429).json({ error: 'Too Many Requests' });
    }
    return res.status(420).json({ error: 'Enhance Your Calm' });
  }
  rateLimit[ip].push(now);
  next();
});

// Routes
app.use('/api', require('./routes'));

// Serve static frontend if build directory exists
app.use(express.static('build'));

// Fallback
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`bl0ck3d API listening on port ${PORT}`);
});
