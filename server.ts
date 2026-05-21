import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || "3000", 10);

  app.use(express.json());

  // AI Travel Mate Endpoint
  app.post("/api/ai/travel-mate", async (req, res) => {
    try {
      const { prompt, context } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: `You are 'WanderBot', a wise and friendly travel assistant for the WanderNode forum. 
          Use the forum context provided to give local secrets and cultural tips. 
          Context: ${context || "No specific context provided."}
          Always encourage meeting people and experiencing local culture.`,
        },
      });
      res.json({ text: response.text });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Failed to generate AI response" });
    }
  });

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Recognize Render hosting environment or official production setting
  const isProduction = process.env.NODE_ENV === "production" || process.env.RENDER === "true";
  const distPath = __dirname.endsWith('dist') ? __dirname : path.join(process.cwd(), 'dist');
  console.log(`Starting server. PORT: ${PORT}, isProduction: ${isProduction}, distPath: ${distPath}`);

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve static files
    console.log(`Serving static files from: ${distPath}`);
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
