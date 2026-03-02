import { Schema, model } from 'mongoose';

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: 'Product' },
        quantity: Number,
        unitPrice: Number
      }
    ],
    status: { type: String, enum: ['created', 'paid', 'fulfilled'], default: 'created', index: true },
    total: Number
  },
  { timestamps: true }
);

export const OrderModel = model('Order', orderSchema);
