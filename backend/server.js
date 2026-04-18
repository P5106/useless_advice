import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// OpenRouter config
const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

// 🔥 Multi Personality Fight Route
app.post("/fight", async (req, res) => {
  try {
    const userInput = req.body.text;

    const completion = await client.chat.completions.create({
      model: "openai/gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `
You are 3 personalities arguing:

Smart 🤓 (logical, calm)
Dumb 🤡 (random, silly)
Savage 😈 (sarcastic, rude)

User problem: ${userInput}

Generate a short funny conversation:

Smart: ...
Dumb: ...
Savage: ...
Smart: ...
Dumb: ...
Savage: ...
`
        }
      ],
      max_tokens: 150,
    });

    const reply = completion.choices[0].message.content;

    res.json({ reply });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});