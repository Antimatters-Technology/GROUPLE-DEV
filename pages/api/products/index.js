import { connectToDatabase } from "../../../lib/mongodb";
import Product from "../../../models/Product"; // Make sure Product model exists

export default async function handler(req, res) {
  try {
    await connectToDatabase(); // Ensure MongoDB is connected

    switch (req.method) {
      case "GET":
        const products = await Product.find({});
        res.status(200).json(products);
        break;

      case "POST":
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
        break;

      default:
        res.setHeader("Allow", ["GET", "POST"]);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
}
