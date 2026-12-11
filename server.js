import "dotenv/config";
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

app.post("/ask", async (req, res) => {
  const question = req.body?.question;

  if (!ai) {
    return res.status(503).json({ error: "API key is not configured." });
  }
  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Send a question in the 'question' field." });
  }

  try {
    const result = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: question.trim().slice(0, 8000),
      config: {
        systemInstruction:
          "Answer the user's question directly in plain language. " +
          "Be concise: normally one to three short sentences. " +
          "Do not add greetings, headings, bullet lists, disclaimers, or follow-up questions " +
          "unless they are necessary for a safe and accurate answer.",
        temperature: 0.4,
        maxOutputTokens: 250
      }
    });

    return res.json({ answer: (result.text || "I don't know.").trim() });
  } catch (error) {
    console.error("NOVA request failed:", error);
    return res.status(502).json({ error: "The AI service could not answer right now." });
  }
});

app.get("/", (_req, res) => {
  res.type("text").send("NOVA Answer API is running. Send POST /ask with { question }.");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`NOVA Answer API listening on port ${port}`));
