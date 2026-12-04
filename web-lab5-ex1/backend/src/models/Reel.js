import mongoose from 'mongoose';

const reelSchema = new mongoose.Schema({
  endorsements: {
    type: Number,
    default: 0,
    min: 0,
  },
});

export const Reel = mongoose.model('Reel', reelSchema);
