const express = require('express');
var cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());

const news = [
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    pubDate: new Date('2026-05-10T09:00:00Z'),
    title: 'Scientists Discover New Species in Amazon Rainforest',
    leadText: 'Researchers have identified over 20 previously unknown species during a recent expedition.',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
    pubDate: new Date('2026-05-09T11:30:00Z'),
    title: 'Global Renewable Energy Capacity Hits Record High',
    leadText: 'Solar and wind installations pushed total renewable capacity past 4,000 GW worldwide.',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    pubDate: new Date('2026-05-08T14:15:00Z'),
    title: 'New Study Links Daily Walking to Improved Brain Health',
    leadText: 'A 10-year study confirms that 30 minutes of walking per day reduces cognitive decline risk by 40%.',
  },
  {
    id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
    pubDate: new Date('2026-05-07T08:45:00Z'),
    title: 'Tech Giants Agree on Open AI Safety Standards',
    leadText: 'Leading technology companies signed a joint framework to establish common AI safety benchmarks.',
  },
];

app.get('/lastNews', (req, res) => {
  res.json(news);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
