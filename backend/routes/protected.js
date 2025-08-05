const auth = require('./middleware/authMiddleware');

app.get('/api/protected', auth, (req, res) => {
  res.json({ msg: 'You are authorized', userId: req.user });
});
