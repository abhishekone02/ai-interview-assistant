
# PrepMate AI – AI Interview Assistant

An AI-powered interview preparation application built using React, Node.js, Express.js, and Google's Gemini API.

PrepMate AI helps candidates prepare for technical interviews by generating structured, easy-to-understand answers to interview questions based on their selected difficulty and experience level.

## Project Objective

The objective of this project is to develop an AI-powered application that demonstrates practical implementation of Artificial Intelligence through API integration, prompt engineering, frontend-backend communication, and application development.

## Problem Statement

Candidates preparing for technical interviews often struggle to find clear, structured, and experience-appropriate explanations for technical questions.

Traditional preparation methods can be time-consuming and may not provide personalized explanations.

## Proposed Solution

PrepMate AI provides an interactive platform where users can enter technical interview questions, select their difficulty level and experience level, and receive structured AI-generated answers using Google's Gemini API.

## Features

- AI-powered interview answer generation.
- Integration with Google Gemini API.
- Customizable difficulty levels.
- Experience-level-based responses.
- Structured answers with five sections:
  1. Direct Answer
  2. Detailed Explanation
  3. Practical Example
  4. Key Points to Remember
  5. Interview Tip
- Loading indicators during AI processing.
- Error handling for API failures.
- Automatic retry mechanism for temporary Gemini API failures.
- Responsive React-based user interface.

## Technology Stack

### Frontend
- React 19
- Vite
- JavaScript
- CSS
- React Markdown
- Remark GFM

### Backend
- Node.js
- Express.js
- JavaScript
- CORS
- dotenv

### Artificial Intelligence
- Google Gemini API
- Google GenAI SDK (`@google/genai`)
- Structured Prompt Engineering

### Development Tools
- Visual Studio Code
- Git and GitHub
- npm
- Google Chrome

## Project Structure

```text
assignment3-ai-interview-assistant/
│
├── backend/
│   ├── node_modules/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## AI API Integration

The application integrates Google's Gemini API through the official `@google/genai` SDK.

The backend exposes a REST API endpoint:

`POST /api/interview/answer`

The frontend sends the following information:

- Interview question
- Difficulty level
- Experience level

The Express.js backend validates the input and constructs a structured prompt containing instructions for generating an interview-oriented answer.

The prompt guides Gemini to provide clear explanations, practical examples, important technical concepts, and interview tips.

The generated response is returned to the frontend and displayed using React Markdown.

A retry mechanism handles temporary API availability issues.

## Environment Configuration

The Gemini API key is stored securely in an environment variable.

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
PORT=5000
```

Replace `YOUR_GEMINI_API_KEY` with your own API key.

**Never upload the `.env` file or expose API credentials publicly.**

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd assignment3-ai-interview-assistant
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

Configure the backend `.env` file as described above.

### 3. Start the backend

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 4. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local Vite URL displayed in the terminal, normally:

`http://localhost:5173`

## Testing

The application was tested using five different technical interview inputs.

| Test | Interview Question Topic |
|---|---|
| 1 | Express.js Middleware |
| 2 | Authentication vs Authorization |
| 3 | Database Normalization |
| 4 | Synchronous vs Asynchronous JavaScript |
| 5 | Four Principles of OOP |

All five test cases successfully generated AI responses.

The application was also tested for temporary Gemini API unavailability. The backend retry mechanism successfully recovered from a temporary API failure.

## Key Learnings

- Integrating an external AI API into a full-stack application.
- Developing REST API endpoints using Express.js.
- Implementing structured prompt engineering.
- Managing environment variables and API credentials securely.
- Connecting a React frontend with a Node.js backend.
- Handling asynchronous API requests.
- Implementing loading indicators and error handling.
- Testing AI-generated responses with different technical inputs.
- Managing project versions using Git and GitHub.

## Challenges Faced

- Handling temporary Gemini API availability issues.
- Implementing automatic retries for failed API requests.
- Managing asynchronous communication between frontend and backend.
- Ensuring structured and readable AI-generated responses.
- Securing API credentials through environment variables.

## GitHub Repository

Repository URL: [To be added after GitHub repository creation]

## Author

Developed as part of an academic assignment on AI-powered application development.

**Project: PrepMate AI – AI Interview Assistant**
