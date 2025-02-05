import { connectToDatabase } from "../../lib/mongodb";
import Startup from "../../models/Startup";

// ✅ Use a better text-generation model
const HF_API_URL = "https://api-inference.huggingface.co/models/facebook/bart-large-cnn";

const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;

async function fetchAIResults(query) {
    const maxRetries = 3;
    let attempt = 0;
  
    while (attempt < maxRetries) {
      try {
        console.log(`🔄 Attempt ${attempt + 1} to fetch AI results...`);
  
        const controller = new AbortController(); // 🛑 Add timeout handling
        const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout
  
        const response = await fetch(HF_API_URL, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${HF_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ inputs: query }),
          signal: controller.signal // ⏳ Handle timeout
        });
  
        clearTimeout(timeout); // ✅ Reset timeout
  
        if (!response.ok) {
          throw new Error(`Hugging Face API error: ${response.status} ${response.statusText}`);
        }
  
        const data = await response.json();
        console.log("✅ AI Response:", data);
  
        const generatedText = data[0]?.generated_text || "No AI results available.";
  
        return generatedText.split("\n").map((text, index) => ({
          name: `AI Startup ${index + 1}`,
          description: text.trim(),
          industry: "AI-Generated",
          fundingStage: "Seed",
          website: "#"
        }));
      } catch (error) {
        console.error(`❌ Error on attempt ${attempt + 1}:`, error.message);
        attempt++;
  
        if (attempt >= maxRetries) {
          throw new Error("Hugging Face API is unavailable after multiple attempts.");
        }
  
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait 2s before retry
      }
    }
  }
  

export default async function handler(req, res) {
  try {
    await connectToDatabase();
  } catch (error) {
    return res.status(500).json({ message: "Database connection failed", error: error.message });
  }

  const { q } = req.query;
  if (!q) return res.status(400).json({ message: "Query is required" });

  try {
    // 🔎 1️⃣ First, search MongoDB
    const results = await Startup.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { industry: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } }
      ]
    });

    if (results.length > 0) {
      return res.json(results);
    }

    // 🤖 2️⃣ Fetch AI-generated startups
    const aiGeneratedStartups = await fetchAIResults(`Generate startup listings related to: ${q}`);
    return res.json(aiGeneratedStartups);
  } catch (error) {
    console.error("API Search Error:", error.message);
    return res.status(500).json({ message: "AI Search failed", error: error.message });
  }
}
