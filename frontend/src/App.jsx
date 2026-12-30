
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [experienceLevel, setExperienceLevel] = useState("Fresher");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateAnswer = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      setError("Please enter an interview question.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/interview/answer",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question,
            difficulty,
            experienceLevel,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">P</span>
          <span>PrepMate <strong>AI</strong></span>
        </div>
        <span className="nav-label">AI Interview Assistant</span>
      </header>

      <main className="main-container">
        <section className="hero">
          <span className="eyebrow">✦ YOUR PERSONAL AI INTERVIEW COACH</span>
          <h1>Prepare Better.<br />
            <span>Interview Smarter.</span>
          </h1>
          <p>
            Practice interview questions and get clear,
            structured answers powered by Google Gemini AI.
          </p>
        </section>

        <section className="workspace">
          <div className="form-panel">
            <h2>Practice Interview Questions</h2>
            <p className="section-description">
              Enter your question and customize your preparation.
            </p>

            <form onSubmit={generateAnswer}>
              <label htmlFor="question">Your Interview Question</label>
              <textarea
                id="question"
                placeholder="Example: Explain the difference between let, const and var in JavaScript..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={2000}
                rows={5}
              />

              <div className="character-count">
                {question.length}/2000
              </div>

              <div className="form-row">
                <div>
                  <label htmlFor="difficulty">Difficulty Level</label>
                  <select
                    id="difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="experience">Experience Level</label>
                  <select
                    id="experience"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                  >
                    <option>Fresher</option>
                    <option>0-2 Years</option>
                    <option>2-5 Years</option>
                    <option>5+ Years</option>
                  </select>
                </div>
              </div>

              {error && <div className="error-message">{error}</div>}

              <button
                type="submit"
                className="generate-button"
                disabled={loading}
              >
                {loading ? "Generating Answer..." : "✦ Generate AI Answer"}
              </button>
            </form>
          </div>

          <div className="answer-panel">
            <div className="answer-heading">
              <div>
                <span className="eyebrow">GEMINI AI RESPONSE</span>
                <h2>Your Answer</h2>
              </div>
              <span className="ai-badge">✦ AI Powered</span>
            </div>

            {loading ? (
              <div className="empty-state">
                <div className="loader"></div>
                <h3>Preparing your answer...</h3>
                <p>Gemini AI is analyzing your question.</p>
              </div>
            ) : answer ? (
              <div className="answer-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {answer}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">✦</div>
                <h3>Your answer will appear here</h3>
                <p>
                  Submit an interview question to receive
                  a structured, AI-generated explanation.
                </p>
              </div>
            )}
          </div>
        </section>

        <footer>
          Built with React, Node.js and Google Gemini AI.
        </footer>
      </main>
    </div>
  );
}

export default App;
