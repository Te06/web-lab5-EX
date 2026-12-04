import mongoose from 'mongoose';
import { app } from './app.js';

const { MONGODB_URI, PORT = '3000' } = process.env;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is required.');
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(MONGODB_URI);
    app.listen(Number(PORT), () => console.log('Exercise 1 API is listening.'));
  } catch {
    console.error('Unable to connect to MongoDB.');
    process.exitCode = 1;
  }
}
