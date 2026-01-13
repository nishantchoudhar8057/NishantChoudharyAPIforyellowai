import express from 'express';

const router = express.Router();

// In-memory store for OTPs
export const otpStore = {};
const OTP_VALUES = [1234, 5678, 7889, 1209];

// POST /triggerOTP
router.post('/', (req, res) => {
  let { phone, dob } = req.body;
  // Fallback: try to parse if body is a string (for edge cases)
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      phone = parsed.phone;
      dob = parsed.dob;
    } catch (e) {}
  }
  if (!phone || !dob) {
    return res.status(400).json({ error: 'Phone number and DOB are required.' });
  }
  // Random OTP
  const otp = OTP_VALUES[Math.floor(Math.random() * OTP_VALUES.length)].toString();
  otpStore[phone] = { otp, dob, verified: false };
  // Return OTP for demo (in real, do not send to client)
  res.json({ otp });
});

// POST /verifyOTP
router.post('/verifyOTP', (req, res) => {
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
