require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const requestLogger = require('./middleware/requestLogger');
const authRoutes = require('./routes/auth');
const hubRoutes = require('./routes/hubs');
const parcelRoutes = require('./routes/parcels');

// Register event listener once at startup
require('./listeners/notificationListener');

const app = express();

// Middleware order: requestLogger -> json -> routers -> 404 -> error
app.use(requestLogger);
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler (registered last)
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Connect to MongoDB then start
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await seedHubs();
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// Seed hubs if none exist
async function seedHubs() {
  const Hub = require('./models/Hub');
  const count = await Hub.countDocuments();
  if (count === 0) {
    await Hub.insertMany([
      { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
      { name: 'Surat Hub', city: 'Surat', pincode: '395001', isOperational: true },
      { name: 'Vadodara Hub', city: 'Vadodara', pincode: '390001', isOperational: false }
    ]);
    console.log('Hubs seeded (3 hubs, 1 non-operational)');
  }
}
