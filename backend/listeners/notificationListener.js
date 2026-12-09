const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  console.log(`[NOTIFY] start - SMS for ${trackingId} to ${email}`);
  try {
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(`[NOTIFY] done - Simulated SMS sent: Parcel ${trackingId} to ${destinationCity} booked for ${email}`);
  } catch (err) {
    console.error(`[NOTIFY] error - ${err.message}`);
  }
});
