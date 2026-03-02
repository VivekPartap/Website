import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    roles: { type: [String], default: ['customer'] },
    searchHistory: { type: [String], default: [] }
  },
  { timestamps: true }
);

export const UserModel = model('User', userSchema);
