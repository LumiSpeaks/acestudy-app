# Acestudy - AI-Powered Learning Platform

A modern, full-stack study application with flashcards, quizzes, and AI-powered learning features.

## Quick Start

### Installation

```bash
npm install
```

### Development

Run both frontend and backend:

```bash
# Terminal 1 - Frontend (Vite dev server)
npm run dev

# Terminal 2 - Backend (Express API)
npm run server:dev
```

Frontend: http://localhost:3000
Backend: http://localhost:5000

### Production Build

```bash
npm run build
```

## Features

- 🧠 **AI-Powered Flashcards** - Upload documents and get instant flashcards
- 📁 **Smart File Processing** - Supports PDF, Word, and text files
- 🤖 **OpenAI Integration** - Optional AI-generated questions (or use free basic mode)
- ⏱️ **Pomodoro Timer** - 45-minute study sessions with breaks
- 📊 **Live Statistics** - Real-time tracking of progress and performance
- 🌓 **Dark/Light Mode** - Beautiful UI with theme switching
- 🎯 **Dynamic Progress** - All stats update automatically as you study
- 🔥 **Streak Tracking** - Build and maintain your study streak

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express
- **Icons**: Lucide React

## Deployment

### Vercel (Frontend)
1. Push to GitHub
2. Import project in Vercel
3. Deploy

### Railway/Render (Backend)
1. Push to GitHub
2. Create new service
3. Set environment variables
4. Deploy

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/study-session` - Create study session with file upload
- `GET /api/flashcards` - Get flashcards
- `POST /api/flashcards` - Create flashcard
- `GET /api/stats` - Get user stats
- `POST /api/stats` - Update stats
- `POST /api/stats/reset` - Reset all statistics

## File Upload & Processing

The app automatically generates flashcards from uploaded documents:

### Supported Formats
- PDF (.pdf)
- Word (.docx, .doc)
- Text (.txt)

### How It Works
1. Upload files during onboarding
2. Backend extracts text content
3. Generates flashcards (AI-powered with OpenAI or basic mode)
4. Start studying immediately!

See `FILE_UPLOAD_GUIDE.md` for detailed instructions.

## OpenAI Integration (Optional)

For AI-powered flashcard generation:

1. Get API key from https://platform.openai.com/api-keys
2. Add to `.env`: `OPENAI_API_KEY=sk-your-key`
3. Restart backend server

**Without OpenAI**: App still works great with basic flashcard generation!

See `OPENAI_SETUP.md` for complete setup guide.
