import express from 'express';
const app = express();
const PORT = 3002;

app.get('/', (req, res) => {
  res.send('=======================Simple JS Web App Running on Port 3002!');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
