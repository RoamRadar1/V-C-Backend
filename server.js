const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'VanLife Connect Backend is running!', status: 'OK' });
});

// Simple register endpoint
app.post('/api/register', (req, res) => {
  console.log('✅ Registration received:', req.body);
  
  res.json({
    success: true,
    message: 'Registration successful!',
    user: {
      id: 1,
      username: req.body.username,
      name: req.body.name
    },
    token: 'demo-token-123'
  });
});

// Use port 5000 (original working port)
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚐 Server running on port ${PORT}`);
});