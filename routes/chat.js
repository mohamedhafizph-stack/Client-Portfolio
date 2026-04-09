import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// This model name is the "Old Reliable" that rarely changes
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

router.post("/", async (req, res) => {
    try {
        const { message } = req.body;
        
        // Simple prompt: Context + User Message
        const prompt = `You are an assistant for Saleeq, an auditor. Question: ${message}`;
        
        const result = await model.generateContent(prompt);
        res.json({ reply: result.response.text() });

    } catch (error) {
        console.error("Error:", error.message);
        res.json({ reply: "I'm having trouble connecting. Try again?" });
    }
});

export default router;