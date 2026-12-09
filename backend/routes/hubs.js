const router = require('express').Router();
const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const cache = new NodeCache({ stdTTL: 60 });

// GET /api/v1/hubs - Public, cached
router.get('/', async (req, res) => {
  try {
    const cached = cache.get('hubs:all');
    if (cached) {
      return res.set('X-Cache', 'HIT').json({ success: true, hubs: cached });
    }
    const hubs = await Hub.find();
    cache.set('hubs:all', hubs);
    res.set('X-Cache', 'MISS').json({ success: true, hubs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PATCH /api/v1/hubs/:id - Agent only, invalidates cache
router.patch('/:id', authGuard, authorize('agent', 'admin'), async (req, res) => {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });
    hub.isOperational = !hub.isOperational;
    await hub.save();
    cache.del('hubs:all');
    res.json({ success: true, hub });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid hub ID' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
