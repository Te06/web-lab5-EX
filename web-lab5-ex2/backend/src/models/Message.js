import mongoose from 'mongoose';

export const roomIdPattern = /^[A-Za-z0-9_-]{1,64}$/;

const messageSchema = new mongoose.Schema({
  roomId: { type: String, required: true, match: roomIdPattern },
  senderUid: { type: String, required: true },
  senderName: { type: String, required: true, trim: true },
  role: { type: String, required: true, enum: ['member'] },
  text: { type: String, required: true, trim: true, maxlength: 2000 },
}, { timestamps: true });

export const Message = mongoose.model('Message', messageSchema);
