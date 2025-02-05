import mongoose from "mongoose";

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

export default mongoose.models.Product || mongoose.model("Product", productSchema);
