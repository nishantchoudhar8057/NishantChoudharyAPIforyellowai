import express from 'express';

const router = express.Router();

// In-memory store for OTPs (shared with otpRoutes in a real app, here for demo)
import { otpStore } from './otpRoutes.js';

router.post('/', (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ error: 'Phone number and OTP are required.' });
  }
  const record = otpStore[phone];
  if (!record) {
    return res.status(400).json({ error: 'No OTP triggered for this phone.' });
  }
  if (record.otp !== otp) {
    return res.status(401).json({ error: 'Invalid OTP.' });
  }
  record.verified = true;
  res.json({ success: true });
});

export default router;