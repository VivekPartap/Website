import { Schema, model } from 'mongoose';

const behaviorLogSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    eventType: { type: String, index: true },
    payload: Schema.Types.Mixed
  },
  { timestamps: true }
);

export const BehaviorLogModel = model('BehaviorLog', behaviorLogSchema);
