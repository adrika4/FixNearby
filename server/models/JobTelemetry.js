import mongoose from 'mongoose';

const coordinatesSchema = new mongoose.Schema({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true }
}, { _id: false });

const jobTelemetrySchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true, index: true },
  workerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker', required: true, index: true },
  checkInCoordinates: { type: coordinatesSchema, required: true },
  checkOutCoordinates: { type: coordinatesSchema },
  distanceFromTargetMeters: { type: Number, required: true },
  checkInTimestamp: { type: Date, default: Date.now },
  checkOutTimestamp: { type: Date },
  durationMinutes: { type: Number },
  status: { type: String, enum: ['checked_in', 'checked_out'], default: 'checked_in' }
}, { timestamps: true });

export default mongoose.model('JobTelemetry', jobTelemetrySchema);