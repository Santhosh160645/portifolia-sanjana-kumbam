
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load server/.env reliably
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env")
});

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

// Receive raw SDP data from React
app.use(express.text({
  type: ["application/sdp", "text/plain"],
  limit: "1mb"
}));

app.use(express.json());

// Server status
app.get("/", (req, res) => {
  res.send("Sanjana AI Server is running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Sanjana backend is healthy"
  });
});

// Create OpenAI Realtime voice connection
app.post("/api/session", async (req, res) => {
  try {
    console.log("Received voice connection request");

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key is missing from server/.env"
      });
    }

    const offerSdp = req.body;

    if (
      typeof offerSdp !== "string" ||
      !offerSdp.startsWith("v=0")
    ) {
      return res.status(400).json({
        error: "Invalid WebRTC SDP offer"
      });
    }

    // Create multipart request for OpenAI
    const formData = new FormData();

    formData.set("sdp", offerSdp);

    formData.set(
      "session",
      JSON.stringify({
        type: "realtime",
        model: "gpt-realtime-2.1",
        instructions:
          "You are Sanjana's friendly portfolio assistant. " +
          "You represent Sanjana Kumbam. Answer questions about her " +
          "education, technical skills and projects using only the " +
          "information provided. Her education includes B.Tech ECE " +
          "from TKR (2021-2025), Intermediate from TSMS Junior College, " +
          "and SSC from ZP High School. Her projects include Student " +
          "Registration and Fee Management System, Navigated.in, " +
          "Coders Junction and her personal portfolio. Be friendly, " +
          "professional and concise. Never invent work experience, " +
          "qualifications or achievements.",
        audio: {
          output: {
            voice: "marin"
          }
        }
      })
    );

    // Send SDP offer securely to OpenAI
    const response = await fetch(
      "https://api.openai.com/v1/realtime/calls",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: formData
      }
    );

    const answerSdp = await response.text();

    if (!response.ok) {
      console.error("OpenAI error:", answerSdp);

      return res.status(response.status).send(answerSdp);
    }

    console.log("OpenAI voice connection created successfully");

    // Send SDP answer back to React
    res.set("Content-Type", "application/sdp");
    res.set("Cache-Control", "no-store");

    const location = response.headers.get("Location");

    if (location) {
      res.set("Location", location);
    }

    return res.status(200).send(answerSdp);

  } catch (error) {
    console.error("Voice session error:", error);

    return res.status(500).json({
      error: "Unable to create OpenAI voice connection"
    });
  }
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    requested: req.originalUrl
  });
});

// Start backend
app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("RUNNING SANJANA SERVER.JS");
  console.log("API key loaded:", Boolean(process.env.OPENAI_API_KEY));
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/health`);
  console.log("--------------------------------");
});