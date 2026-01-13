// Language restriction middleware
export default function (req, res, next) {
  const text = JSON.stringify(req.body) + JSON.stringify(req.query) + (req.headers['x-user-message'] || '');
  // Simple check for non-English (basic, for demo)
  const nonEnglish = /[\u0400-\u04FF\u0600-\u06FF\u0900-\u097F\u4E00-\u9FFF]/.test(text);
  if (nonEnglish) {
    return res.status(400).json({ error: 'Sorry, I can only operate in English.' });
  }
  next();
}
