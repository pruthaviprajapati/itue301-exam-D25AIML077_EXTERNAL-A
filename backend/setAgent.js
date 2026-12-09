const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI).then(async () => {
  const Customer = require('./models/Customer');
  await Customer.updateOne({ email: 'agent@swiftparcel.com' }, { role: 'agent' });
  console.log('Agent role set');
  process.exit(0);
});
