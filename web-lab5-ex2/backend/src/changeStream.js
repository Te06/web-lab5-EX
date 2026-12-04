import { Message } from './models/Message.js';

export function startMessageStream(pusher) {
  const stream = Message.watch([
    { $match: { operationType: 'insert' } },
  ]);

  stream.on('change', async ({ fullDocument: doc }) => {
    try {
      await pusher.trigger('room-' + doc.roomId, 'chat-message', {
        _id: doc._id.toString(),
        text: doc.text,
        senderName: doc.senderName,
        createdAt: doc.createdAt,
      });
    } catch {
      console.error('Message broadcast failed.');
    }
  });
  stream.on('error', () => console.error('Message change stream failed.'));

  return stream;
}
