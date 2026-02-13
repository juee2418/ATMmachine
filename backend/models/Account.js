import { Schema, model } from 'mongoose';

const accountSchema = new Schema({
  accountNumber: { type: String, required: true, unique: true },
  cardPin: { type: String, required: true },
  balance: { type: Number, default: 0 },
  atmCardNo: { type: String, required: true, unique: true },
  holderName: { type: String, required: true },
});

export default model('Account', accountSchema);