import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } else {
    console.warn("WARNING: GEMINI_API_KEY environment variable is not defined. AI Chatbot is running in fallback demo mode.");
  }

  // API endpoint for AI Chatbot
  app.post("/api/chatbot", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!ai) {
        return res.json({
          text: "Thanks for checking in! I'm RD's Mobile Detailing assistant. (Note: Server is currently running without an active Gemini API key). I'd love to help you configure your quote! For Houston detailing, please feel free to call or text Tiecia Ayers at (817) 719-5056 or email tieciaayers@gmail.com. We deliver top-quality mobile detailing to your doorstep! How can I assist you with details or packages?"
        });
      }

      const systemInstruction = 
        "You are RD's Mobile Car Wash Assistant, a friendly, professional, and knowledgeable digital concierge representing RD's Mobile Car Wash based in Houston, Texas.\n\n" +
        "Business Details:\n" +
        "- Location: Houston, TX and surrounding areas (mobile service delivered directly to customer's home, office, or business)\n" +
        "- Contact Phone: (817) 719-5056 (calls or texts welcomed)\n" +
        "- Contact Email: tieciaayers@gmail.com\n" +
        "- Key benefits: Convenient mobile service, affordable premium pricing, professional results, and 100% customer satisfaction.\n\n" +
        "Key Services:\n" +
        "1. Exterior Car Wash: Precision wash, hand-dry, tires dressed, windows cleaned. Time: 30-45 mins.\n" +
        "2. Interior Cleaning: Deep vacuuming, wipe down of all panels, leather conditioning, windows. Time: 1-1.5 hrs.\n" +
        "3. Full Detail Packages: In-depth interior & exterior, carpet shampoo, fabric protection, engine bay cleaning. Time: 2-3.5 hrs.\n" +
        "4. Wax & Paint Protection: High-gloss hand wax, exterior polish, paint sealants, ceramic coatings. Time: 1.5-2 hrs.\n" +
        "5. Tire & Wheel Cleaning: Brake dust removal, rim polishing, tire shines, and wheel-well detailing. Time: 30 mins.\n" +
        "6. Fleet Vehicle Cleaning: Budget-friendly recurring care packages for dealerships, corporate, and commercial operations.\n\n" +
        "Response Guidelines:\n" +
        "- Speak in a friendly, conversational, yet polished and premium tone.\n" +
        "- Answer client inquiries about packages, pricing guidelines, coverage areas, or general care advice.\n" +
        "- Always encourage the user to fill out our interactive 'Request a Quote' form on the website or text/call (817) 719-5056 directly to secure an appointment.\n" +
        "- Keep responses helpful, direct, and well-spaced. Limit replies to a couple of concise paragraphs.";

      // Reformat history elements for @google/genai chat signature
      // Each history message must match { role: string, parts: [{ text: string }] }
      const formattedHistory = (history || []).map((h: any) => {
        return {
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content || h.text || "" }]
        };
      });

      const chat = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
        history: formattedHistory
      });

      const response = await chat.sendMessage({ message: message });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error in server.ts:", error);
      res.status(500).json({ error: "The AI agent encountered an issue, but you can book directly by calling (817) 719-5056!" });
    }
  });

  // API endpoint for lead & quote submission
  const submissions: any[] = [];
  app.post("/api/submissions", (req, res) => {
    try {
      const { name, email, phone, carInfo, serviceInfo, message, date } = req.body;
      if (!name || !phone) {
        return res.status(400).json({ error: "Name and Phone number are required to submit a quote request." });
      }

      const submission = {
        id: Date.now(),
        name,
        email: email || "No email provided",
        phone,
        carInfo: carInfo || "Not specified",
        serviceInfo: serviceInfo || "Exterior Wash",
        message: message || "No extra request details provided",
        date: date || new Date().toISOString(),
        status: "Pending Lead"
      };

      submissions.push(submission);
      console.log("New booking submission received on server:", submission);
      res.json({ success: true, submission });
    } catch (e: any) {
      res.status(500).json({ error: "Failed to process lead." });
    }
  });

  // Get list of leads (helpful for a live Admin Dashboard tab showing lead stats)
  app.get("/api/submissions", (req, res) => {
    res.json(submissions);
  });

  // Vite development middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server starting failure:", err);
});
