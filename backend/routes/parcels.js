const router = require('express').Router();
const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const parcelEvents = require('../events/parcelEvents');
const Customer = require('../models/Customer');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

const computeCharge = (weightKg, serviceType) => {
  const base = 50 + 20 * weightKg;
  return Math.round(serviceType === 'express' ? base * 1.5 : base);
};

const generateTrackingId = () =>
  'SP' + Date.now() + Math.random().toString(36).substring(2, 6).toUpperCase();

// POST /api/v1/parcels - Customer books a parcel
router.post('/', authGuard, authorize('customer', 'admin'), validateParcel, async (req, res) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    const hub = await Hub.findById(originHubId);
    if (!hub) return res.status(400).json({ success: false, message: 'Origin hub not found' });
    if (!hub.isOperational) return res.status(400).json({ success: false, message: 'Origin hub is not operational' });

    const charge = computeCharge(parseFloat(weightKg), serviceType || 'standard');
    const trackingId = generateTrackingId();

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg: parseFloat(weightKg),
      serviceType: serviceType || 'standard',
      charge
    });

    // Emit event (non-blocking)
    const customer = await Customer.findById(req.user.id);
    parcelEvents.emit('parcel-booked', {
      trackingId,
      destinationCity,
      email: customer?.email || 'unknown'
    });

    res.status(201).json({ success: true, parcel });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid ID format' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/v1/parcels/my - Customer's parcels
router.get('/my', authGuard, async (req, res) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .populate('originHubId', 'name city')
      .sort({ createdAt: -1 });
    res.json({ success: true, parcels });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PATCH /api/v1/parcels/:id/cancel - Owner only
router.patch('/:id/cancel', authGuard, async (req, res) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not the owner' });
    }
    if (parcel.status !== 'booked') {
      return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
    }
    parcel.status = 'cancelled';
    await parcel.save();
    res.json({ success: true, parcel });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid parcel ID' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PATCH /api/v1/parcels/:id/status - Agent only
router.patch('/:id/status', authGuard, authorize('agent', 'admin'), async (req, res) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });

    const { status } = req.body;
    const currentIndex = FLOW.indexOf(parcel.status);
    const newIndex = FLOW.indexOf(status);

    if (newIndex === -1 || newIndex !== currentIndex + 1) {
      return res.status(400).json({ success: false, message: 'Invalid status transition' });
    }

    parcel.status = status;
    await parcel.save();
    res.json({ success: true, parcel });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid parcel ID' });
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
