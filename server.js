import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("⚠️  ERROR: OPENAI_API_KEY is not set in environment variables!");
  console.error("Please create a .env file with: OPENAI_API_KEY=your-key-here");
  process.exit(1);
}

const client = new OpenAI({
  apiKey: apiKey
});

// POST /criteria-check
app.post("/criteria-check", async (req, res) => {
  try {
    const { text, criteria } = req.body;

const prompt = `
You are providing quick marking feedback for a student's English draft.

Mark using a BALANCED approach:
- Mark criteria as "met" if the text mostly satisfies it.
- Only mark "not met" if the text clearly fails it.
- Never be harsh.
- Feedback must stay VERY short.

Adjust detail to the number of criteria:
- If there are 1–4 criteria: you can use up to ~25 words of feedback+improvement for each.
- If there are 5–10 criteria: keep each to about 15 words total.
- If there are more than 10 criteria: keep each to about 8–10 words total.

For each criterion, return:
- "feedback": 1 short sentence about how well the draft meets it.
- "improvement": 1 short suggestion for how to improve for this criterion, if possible.

Student text:
"""
${text}
"""

Success Criteria:
${criteria.map((c, i) => `${i + 1}. ${c}`).join("\n")}

Return ONLY valid JSON:
{
  "results": [
    { "criteria": "...", "met": true/false, "feedback": "...", "improvement": "..." },
    ...
  ],
  "summary": "1 short sentence about overall performance"
}
`;


    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    res.json(JSON.parse(completion.choices[0].message.content));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error", details: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Criteria Checker API running at http://localhost:${PORT}`)
);
