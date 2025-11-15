import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

// Configure CORS to allow Vercel frontend
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://acestudy-app.vercel.app',
    'https://acestudy-app-git-main-freds-projects-d8f8c8e8.vercel.app',
    /\.vercel\.app$/  // Allow all Vercel preview deployments
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

let studySessions = [];
let flashcards = [];
let userStats = {
  cardsMastered: 0,
  quizAverage: 0,
  studyTime: 0,
  streak: 0,
  totalCards: 0,
  correctAnswers: 0,
  totalAnswers: 0,
  sessionsCompleted: 0,
  lastStudyDate: null
};

// Helper function to extract text from uploaded files
async function extractTextFromFile(filePath, filename) {
  try {
    const ext = path.extname(filename).toLowerCase();
    
    if (ext === '.txt') {
      const content = await fs.readFile(filePath, 'utf-8');
      return content;
    } else if (ext === '.pdf') {
      // For PDF, we'll need pdf-parse
      try {
        const pdfParse = await import('pdf-parse');
        const dataBuffer = await fs.readFile(filePath);
        const data = await pdfParse.default(dataBuffer);
        return data.text;
      } catch (error) {
        console.error('PDF parsing error:', error);
        return null;
      }
    } else if (ext === '.docx' || ext === '.doc') {
      // For DOCX, we'll use mammoth
      try {
        const mammoth = await import('mammoth');
        const result = await mammoth.extractRawText({ path: filePath });
        return result.value;
      } catch (error) {
        console.error('DOCX parsing error:', error);
        return null;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error extracting text:', error);
    return null;
  }
}

// Helper function to generate flashcards from text using OpenAI
async function generateFlashcardsFromText(text, topics = '') {
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  
  // If no OpenAI key, generate basic flashcards from text
  if (!OPENAI_API_KEY) {
    console.log('No OpenAI API key found, generating basic flashcards from text...');
    return generateBasicFlashcards(text, topics);
  }
  
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert educator who creates high-quality multiple-choice flashcards for studying. Generate flashcards in JSON format.'
          },
          {
            role: 'user',
            content: `Create 10 multiple-choice flashcards from this content. ${topics ? `Focus on these topics: ${topics}` : ''}\n\nContent:\n${text.substring(0, 3000)}\n\nReturn ONLY a JSON array with this exact format:\n[{"question": "...", "options": ["A", "B", "C", "D"], "correctAnswer": 0}]\n\nMake sure correctAnswer is the index (0-3) of the correct option.`
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });
    
    const data = await response.json();
    
    if (data.error) {
      console.error('OpenAI API error:', data.error);
      return generateBasicFlashcards(text, topics);
    }
    
    const content = data.choices[0].message.content;
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    
    if (jsonMatch) {
      const cards = JSON.parse(jsonMatch[0]);
      return cards.map((card, index) => ({
        id: Date.now() + index,
        ...card
      }));
    }
    
    return generateBasicFlashcards(text, topics);
  } catch (error) {
    console.error('Error generating flashcards with OpenAI:', error);
    return generateBasicFlashcards(text, topics);
  }
}

// Fallback: Generate basic flashcards from text without AI
function generateBasicFlashcards(text, topics = '') {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
  const cards = [];
  
  // Generate up to 10 flashcards
  for (let i = 0; i < Math.min(10, sentences.length); i++) {
    const sentence = sentences[i].trim();
    if (sentence.length < 20) continue;
    
    // Extract key terms (simple approach)
    const words = sentence.split(' ').filter(w => w.length > 5);
    const keyWord = words[Math.floor(Math.random() * words.length)] || 'concept';
    
    cards.push({
      id: Date.now() + i,
      question: `What is the main concept in: "${sentence.substring(0, 100)}..."?`,
      options: [
        keyWord,
        'Alternative concept',
        'Different approach',
        'Other interpretation'
      ],
      correctAnswer: 0
    });
  }
  
  if (cards.length === 0) {
    // Default fallback cards
    return [
      {
        id: Date.now(),
        question: `What is the main topic of the uploaded content?`,
        options: [topics || 'Main subject', 'Secondary topic', 'Related concept', 'Different subject'],
        correctAnswer: 0
      },
      {
        id: Date.now() + 1,
        question: 'Based on the content, which statement is most accurate?',
        options: ['The content provides detailed information', 'The content is brief', 'The content is unclear', 'The content is unrelated'],
        correctAnswer: 0
      }
    ];
  }
  
  return cards;
}

// Root route for Railway deployment check
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Acestudy API Server',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      studySession: 'POST /api/study-session',
      flashcards: 'GET /api/flashcards',
      stats: 'GET /api/stats'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Acestudy API is running' });
});

app.post('/api/study-session', upload.array('files'), async (req, res) => {
  try {
    const { hours, subjects, topics } = req.body;
    const files = req.files;
    
    const session = {
      id: Date.now(),
      hours,
      subjects,
      topics,
      files: files ? files.map(f => ({ name: f.originalname, path: f.path })) : [],
      createdAt: new Date()
    };
    
    studySessions.push(session);
    
    let generatedFlashcards = [];
    let extractedText = '';
    
    // Extract text from uploaded files
    if (files && files.length > 0) {
      console.log(`Processing ${files.length} file(s)...`);
      
      for (const file of files) {
        const text = await extractTextFromFile(file.path, file.originalname);
        if (text) {
          extractedText += text + '\n\n';
          console.log(`Extracted ${text.length} characters from ${file.originalname}`);
        }
      }
    }
    
    // Generate flashcards from extracted text or topics
    if (extractedText.trim().length > 50) {
      console.log('Generating flashcards from extracted text...');
      generatedFlashcards = await generateFlashcardsFromText(extractedText, topics);
    } else if (topics && topics.trim().length > 10) {
      console.log('Generating flashcards from topics...');
      generatedFlashcards = await generateFlashcardsFromText(topics, topics);
    } else {
      // Default flashcards if no content
      generatedFlashcards = [
        {
          id: Date.now(),
          question: "What is your primary study goal?",
          options: ["Master the material", "Pass the exam", "Understand concepts", "Review content"],
          correctAnswer: 0
        },
        {
          id: Date.now() + 1,
          question: "How would you rate your current understanding?",
          options: ["Beginner", "Intermediate", "Advanced", "Expert"],
          correctAnswer: 1
        }
      ];
    }
    
    flashcards = generatedFlashcards;
    
    res.json({
      success: true,
      session,
      flashcards: generatedFlashcards,
      message: `Generated ${generatedFlashcards.length} flashcards from your content`
    });
  } catch (error) {
    console.error('Error creating study session:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      success: false, 
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

app.get('/api/flashcards', (req, res) => {
  res.json({ success: true, flashcards });
});

app.post('/api/flashcards', (req, res) => {
  try {
    const newCard = {
      id: Date.now(),
      ...req.body
    };
    flashcards.push(newCard);
    res.json({ success: true, flashcard: newCard });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/stats', (req, res) => {
  res.json({ success: true, stats: userStats });
});

app.post('/api/stats', (req, res) => {
  try {
    // Merge incoming stats with existing stats
    userStats = { ...userStats, ...req.body };
    
    // Recalculate quiz average if needed
    if (userStats.totalAnswers > 0) {
      userStats.quizAverage = Math.round((userStats.correctAnswers / userStats.totalAnswers) * 100);
    }
    
    res.json({ success: true, stats: userStats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/stats/reset', (req, res) => {
  try {
    userStats = {
      cardsMastered: 0,
      quizAverage: 0,
      studyTime: 0,
      streak: 0,
      totalCards: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      sessionsCompleted: 0,
      lastStudyDate: null
    };
    res.json({ success: true, stats: userStats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/sessions', (req, res) => {
  res.json({ success: true, sessions: studySessions });
});

app.listen(PORT, () => {
  console.log(`🚀 Acestudy API running on http://localhost:${PORT}`);
});
