import { connectToDatabase } from "../../../lib/mongodb";
import Startup from "../../../models/Startup";

export default async function handler(req, res) {
  await connectToDatabase();

  switch (req.method) {
    case "GET":
      const startups = await Startup.find({});
      res.status(200).json(startups);
      break;

    case "POST":
      try {
        const startup = new Startup(req.body);
        await startup.save();
        res.status(201).json(startup);
      } catch (error) {
        res.status(500).json({ message: "Error saving startup", error: error.message });
      }
      break;

    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
