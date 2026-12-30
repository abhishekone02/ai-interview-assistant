
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "AI Interview Assistant backend is running!"
  });
});

// AI Interview Answer endpoint
app.post("/api/interview/answer", async (req, res) => {
  try {
    const { question, difficulty, experienceLevel } = req.body;

    // Input validation
    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide an interview question."
      });
    }

    if (question.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Question must be under 2000 characters."
      });
    }

    const selectedDifficulty = difficulty || "Intermediate";
    const selectedExperience = experienceLevel || "Fresher";

    // Structured prompt engineering
    const prompt = `
You are an expert technical interview coach.

Your task is to help candidates prepare for job interviews.

INTERVIEW QUESTION:
${question}

CANDIDATE DETAILS:
- Difficulty: ${selectedDifficulty}
- Experience Level: ${selectedExperience}

INSTRUCTIONS:
1. Explain the answer clearly and accurately.
2. Match the complexity to the candidate's experience.
3. Include a practical example wherever relevant.
4. Highlight important technical concepts.
5. Avoid unnecessary explanations.

STRUCTURE YOUR RESPONSE USING THESE HEADINGS:

1. Direct Answer
2. Detailed Explanation
3. Practical Example
4. Key Points to Remember
5. Interview Tip

Use professional, beginner-friendly language.
If the question is not interview-related, politely guide
the user to enter a relevant interview question.
`;

    // Initialize Gemini SDK
    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

        
    // Generate AI response with automatic retry
    console.log("Calling Gemini API...");

    const startTime = Date.now();

    let response;
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`Gemini API attempt ${attempt}/${maxAttempts}`);

            response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
            });

            console.log("Gemini response received successfully.");
            break;

        } catch (error) {
            const status = Number(error.status || error.code);

            const retryable =
                [429, 500, 502, 503, 504].includes(status) ||
                /UNAVAILABLE|high demand|overloaded|temporarily unavailable/i.test(
                    error.message || ""
                );

            if (!retryable || attempt === maxAttempts) {
                throw error;
            }

            const delay = attempt * 1000;

            console.warn(
                `Gemini temporarily unavailable. Retrying in ${delay / 1000} second(s)...`
            );

            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    const endTime = Date.now();

    console.log(`Gemini API took ${(endTime - startTime) / 1000} seconds.`);


    res.json({
      success: true,
      question,
      answer: response.text
    });

  } catch (error) {
    console.error("Gemini API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to generate an answer. Please try again."
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`AI Interview Assistant backend running on port ${PORT}`);
});
