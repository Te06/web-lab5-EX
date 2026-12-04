import express from 'express';
import { Reel } from './models/Reel.js';

export const app = express();

app.patch('/api/v2/reels/:id/endorse', async (req, res) => {
  const updated = await Reel.findByIdAndUpdate(
    req.params.id,
    { $inc: { endorsements: 1 } },
    { new: true, runValidators: true },
  );

  if (!updated) {
    return res.status(404).json({ error: 'Reel not found' });
  }

  return res.json(updated);
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.name === 'CastError' && error.path === '_id') {
    return res.status(400).json({ error: 'Invalid reel ID' });
  }
  return res.status(500).json({ error: 'Internal server error' });
});
