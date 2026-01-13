import express from 'express';

const router = express.Router();

// In-memory mock data
const userLoans = {
  '9999999999': [
    { id: 'LN001', type: 'Home Loan', tenure: 120, internal_code: 'A1', audit_date: '2025-01-01', interest_rate: 7.5, principal_pending: 500000, interest_pending: 20000, nominee: 'John Doe' },
    { id: 'LN002', type: 'Car Loan', tenure: 60, internal_code: 'B2', audit_date: '2025-01-01', interest_rate: 8.2, principal_pending: 200000, interest_pending: 8000, nominee: 'Jane Doe' }
  ]
};

// GET/POST /getLoanAccounts
router.all('/', (req, res) => {
  const { phone } = req.body.phone ? req.body : req.query;
  if (!phone) return res.status(400).json({ error: 'Phone number required.' });
  // Token optimization: Only send needed fields
  const loans = (userLoans[phone] || []).map(({ id, type, tenure }) => ({ id, type, tenure }));
  if (!loans.length) return res.status(404).json({ error: 'No loans found.' });
  res.json({ accounts: loans });
});

// GET/POST /loanDetails
router.all('/loanDetails', (req, res) => {
  const { phone, accountId } = req.body.accountId ? req.body : req.query;
  if (!phone || !accountId) return res.status(400).json({ error: 'Phone and Account ID required.' });
  const loan = (userLoans[phone] || []).find(l => l.id === accountId);
  if (!loan) return res.status(404).json({ error: 'Loan not found.' });
  // Only send needed fields for DRM
  const { tenure, interest_rate, principal_pending, interest_pending, nominee } = loan;
  res.json({ tenure, interest_rate, principal_pending, interest_pending, nominee });
});

export default router;
