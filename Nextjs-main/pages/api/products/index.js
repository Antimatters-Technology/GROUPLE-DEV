import connectToDatabase from '../../../lib/mongodb';
import Product from '../../../lib/mongodb';

export default async function handler(req, res) {
    await connectToDatabase();
    switch (req.method) {
        case 'GET':
            const products = await Product.find({});
            res.status(200).json(products);
            break;
        case 'POST':
            const product = new Product(req.body);
            await product.save();
            res.status(201).json(product);
            break;
        default:
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}