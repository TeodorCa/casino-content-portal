import express from 'express';
import cors from 'cors';
import { casinoContent } from './casinoContent';

const app = express();
const PORT = 5001;

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000']
}));

app.use(express.json());

app.get('/api/content', (req, res) => {
  console.log('fetching casino content...');
  try {
    res.json(casinoContent);
  } catch (err) {
    console.error('Error serving content:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/content`);
});
export default app;