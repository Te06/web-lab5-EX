import express from 'express';
import { Message, roomIdPattern } from './models/Message.js';
import { verifyFirebaseToken } from './verifyFirebaseToken.js';

export function createApp(auth) {
  const app = express();

  app.post('/api/v2/messages', verifyFirebaseToken(auth), express.json(), async (req, res) => {
    const { roomId, text } = req.body ?? {};
    if (typeof roomId !== 'string' || !roomIdPattern.test(roomId)
      || typeof text !== 'string' || !text.trim() || text.trim().length > 2000) {
      return res.status(400).json({ error: 'Valid roomId and text are required' });
    }

    const message = await Message.create({
      roomId,
      text,
      senderUid: req.auth.uid,
      senderName: req.auth.name?.trim() || req.auth.uid,
      role: 'member',
    });

    return res.status(201).json({ _id: message._id });
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON' });
    }
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Request body too large' });
    }
    return res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
