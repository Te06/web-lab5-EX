import { once } from 'node:events';
import mongoose from 'mongoose';
import Pusher from 'pusher';
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { createApp } from './app.js';
import { startMessageStream } from './changeStream.js';

const {
  MONGODB_URI, PUSHER_APP_ID, PUSHER_KEY, PUSHER_SECRET, PUSHER_CLUSTER,
  FIREBASE_PROJECT_ID, PORT = '3000',
} = process.env;

if (![MONGODB_URI, PUSHER_APP_ID, PUSHER_KEY, PUSHER_SECRET, PUSHER_CLUSTER, FIREBASE_PROJECT_ID].every(Boolean)) {
  console.error('MongoDB, Pusher, and Firebase runtime configuration is required.');
  process.exitCode = 1;
} else {
  let stream;
  try {
    const firebase = initializeApp({ credential: applicationDefault(), projectId: FIREBASE_PROJECT_ID });
    const pusher = new Pusher({
      appId: PUSHER_APP_ID,
      key: PUSHER_KEY,
      secret: PUSHER_SECRET,
      cluster: PUSHER_CLUSTER,
      useTLS: true,
    });
    await mongoose.connect(MONGODB_URI);
    stream = startMessageStream(pusher);
    const server = createApp(getAuth(firebase)).listen(Number(PORT));
    await once(server, 'listening');
    console.log('Exercise 2 API is listening.');

    async function shutdown() {
      server.close();
      await stream.close().finally(() => mongoose.disconnect());
    }

    const stop = () => void shutdown().catch(() => {
      console.error('Shutdown failed.');
      process.exitCode = 1;
    });
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
  } catch {
    console.error('Exercise 2 API failed to start.');
    process.exitCode = 1;
    await stream?.close().catch(() => {});
    await mongoose.disconnect().catch(() => {});
  }
}
