const { news, articles } = require('./data');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;
app.use(cors());

// request by on mount
app.get('/lastNews', (req, res) => {
  res.json(news);
});

// lazy request
app.get('/article', (req, res) => {
  const randomIndex = Math.floor(Math.random() * articles.length);
  res.json(articles[randomIndex]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
