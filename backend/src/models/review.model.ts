import { Schema, model } from 'mongoose';

const reviewSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    productId: { type: Schema.Types.ObjectId, ref: 'Product', index: true },
    rating: { type: Number, min: 1, max: 5 },
    comment: String
  },
  { timestamps: true }
);

export const ReviewModel = model('Review', reviewSchema);
