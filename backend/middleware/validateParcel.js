const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body;
  if (!destinationCity || destinationCity.trim() === '') {
    return res.status(400).json({ success: false, message: 'destinationCity is required' });
  }
  if (isNaN(weightKg) || weightKg === undefined || weightKg === '') {
    return res.status(400).json({ success: false, message: 'weightKg must be a number' });
  }
  const allowed = ['standard', 'express'];
  if (serviceType && !allowed.includes(serviceType)) {
    return res.status(400).json({ success: false, message: 'serviceType must be standard or express' });
  }
  next();
};

module.exports = validateParcel;
