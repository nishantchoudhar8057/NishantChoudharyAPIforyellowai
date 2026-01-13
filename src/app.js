import express from 'express';


import otpRoutes from './routes/otpRoutes.js';
import verifyOtpRoutes from './routes/verifyOtpRoutes.js';
import loanRoutes from './routes/loanRoutes.js';
import csatRoutes from './routes/csatRoutes.js';
import languageMiddleware from './middleware/language.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(languageMiddleware);

app.use('/triggerOTP', otpRoutes);
app.use('/verifyOTP', verifyOtpRoutes);
app.use('/getLoanAccounts', loanRoutes);
app.use('/loanDetails', loanRoutes);
app.use('/csat', csatRoutes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
