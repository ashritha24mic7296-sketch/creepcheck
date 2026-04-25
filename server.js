import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const HF_API_KEY = process.env.HF_API_KEY;

app.post("/analyze", async (req, res) => {
  try {
    const chat = req.body.chat;

    console.log("BODY:", req.body);

    if (!chat) {
      return res.status(400).json({ error: "chat missing" });
    }

    // 🔥 USING FETCH (NO AXIOS BUGS)
    const hfResponse = await fetch(
      "https://api-inference.huggingface.co/models/facebook/bart-large-mnli",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: chat,
          parameters: {
            candidate_labels: [
              "gaslighting",
              "guilt-tripping",
              "control",
              "manipulation",
              "love bombing",
              "healthy conversation"
            ]
          }
        })
      }
    );

    const data = await hfResponse.json();

    console.log("HF RESPONSE:", data);

    // handle loading / errors
    if (data.error) {
      return res.json({
        vibe: "calm",
        summary: "Model is loading… try again in a few seconds 💗",
        flags: [],
        reply: {
          gentle: "Wait a sec 💭",
          honest: "Still loading 😭",
          boundary: "Try again soon"
        }
      });
    }

    const label = data.labels[0];
    const score = data.scores[0];

    res.json({
      vibe: score > 0.6 ? "concerning" : "calm",
      summary: `Detected: ${label}`,
      flags: [
        {
          type: label,
          confidence: Math.round(score * 100)
        }
      ],
      reply: {
        gentle: "Hey, I needed some time 💗",
        honest: "That felt a bit overwhelming.",
        boundary: "Please give me some space."
      }
    });

  } catch (err) {
    console.error("ERROR:", err.message);

    res.status(500).json({
      error: err.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});