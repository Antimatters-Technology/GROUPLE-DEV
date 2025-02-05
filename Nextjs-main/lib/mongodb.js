import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    offer: {
        type: String,
        required: true,
      },
      subOffer: {
        type: String,
        required: true,
      },
      uniqueCode: {
        type: String,
        required: true,
      },
});

export default mongoose.models.Product || mongoose.model('Product', productSchema,"products");

export async function mongooseConnect() {
  try {
    await connectToDatabase(); // Use the connectToDatabase function from the provided context
    return true;
  } catch (err) {
    throw new Error(err);
  }
}