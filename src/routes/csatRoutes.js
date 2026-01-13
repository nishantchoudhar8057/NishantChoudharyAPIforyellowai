import express from 'express';

const router = express.Router();

// POST /csat
router.post('/csat', (req, res) => {
  const { rating } = req.body;
  if (!rating || !['Good', 'Average', 'Bad'].includes(rating)) {
    return res.status(400).json({ error: 'Rating must be Good, Average, or Bad.' });
  }
  res.json({ success: true });
});

export default router;
