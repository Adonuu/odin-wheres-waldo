import express from 'express';
import cors from 'cors';
import { Coordinate } from '../../shared';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running!' });
});

app.get('/api/data', (req, res) => {
  res.json({ data: ['item1', 'item2', 'item3'] });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});