# 📁 File Upload & Flashcard Generation Guide

## How It Works

Acestudy automatically generates flashcards from your uploaded documents! Here's the complete workflow:

### 1. Upload Your Files
During onboarding (or anytime), you can:
- **Drag & drop** files into the upload area
- **Click to browse** and select files
- Upload multiple files at once

### 2. Supported File Types
- ✅ **PDF** (.pdf) - Textbooks, papers, notes
- ✅ **Word** (.docx, .doc) - Documents, essays
- ✅ **Text** (.txt) - Plain text notes

### 3. Processing
The backend will:
1. Extract text from your documents
2. Analyze the content
3. Generate flashcards automatically
4. Return them to your study dashboard

### 4. Flashcard Generation

#### With OpenAI API Key (Recommended):
- 🤖 AI-powered question generation
- 📚 Context-aware answers
- 🎯 High-quality multiple choice options
- 💡 Intelligent difficulty levels

#### Without OpenAI API Key (Free):
- 📝 Text-based question generation
- 🔍 Extracts key concepts
- ✅ Still fully functional
- 💰 No cost

## Step-by-Step Usage

### First Time Setup

1. **Start the app**:
   ```bash
   npm run dev          # Terminal 1
   npm run server:dev   # Terminal 2
   ```

2. **Open** http://localhost:3000

3. **Complete onboarding**:
   - Step 1: Set study hours
   - Step 2: Number of subjects
   - Step 3: Upload files or type topics

4. **Upload your files**:
   - Drag files into the upload zone
   - Or click to browse
   - See uploaded files listed
   - Remove any by clicking the X

5. **Click "Start Learning"**:
   - Backend processes your files
   - Flashcards are generated
   - You're taken to the flashcard view

### Using the Flashcards

Once generated, you can:
- ✅ Answer multiple choice questions
- ✅ See correct/incorrect feedback
- ✅ Mark cards as "Difficult" for review
- ✅ Mark cards as "Mastered" when learned
- ✅ Track your progress in real-time

## Example Files to Test

### Test File Included
We've included `test-content.txt` with machine learning content. Try uploading it!

### Create Your Own Test File

**Simple Text File** (test.txt):
```
Photosynthesis is the process by which plants convert light energy into chemical energy.

Chlorophyll is the green pigment in plants that absorbs light energy.

The Calvin cycle is the light-independent reaction in photosynthesis.

Stomata are small openings in leaves that allow gas exchange.
```

**Study Notes** (notes.txt):
```
Chapter 1: Introduction to Economics

Supply and Demand
- Supply: The amount of a product available
- Demand: How much consumers want the product
- Equilibrium: Where supply meets demand

Market Structures
1. Perfect Competition: Many sellers, identical products
2. Monopoly: Single seller controls the market
3. Oligopoly: Few large sellers dominate
```

## Technical Details

### Text Extraction

**PDF Files**:
- Uses `pdf-parse` library
- Extracts all text content
- Handles multi-page documents
- Works with most PDF formats

**Word Documents**:
- Uses `mammoth` library
- Extracts formatted text
- Supports .docx and .doc
- Preserves basic structure

**Text Files**:
- Direct UTF-8 reading
- Fastest processing
- No conversion needed

### Flashcard Generation Logic

#### With OpenAI:
```javascript
1. Extract text from files
2. Send to OpenAI GPT-3.5
3. Request 10 multiple-choice questions
4. Parse JSON response
5. Display in app
```

#### Without OpenAI:
```javascript
1. Extract text from files
2. Split into sentences
3. Identify key concepts
4. Generate questions from sentences
5. Create multiple choice options
6. Display in app
```

## API Endpoints

### Create Study Session
```http
POST /api/study-session
Content-Type: multipart/form-data

Body:
- hours: string
- subjects: string
- topics: string
- files: File[]

Response:
{
  "success": true,
  "session": {...},
  "flashcards": [...],
  "message": "Generated 10 flashcards from your content"
}
```

### Get Flashcards
```http
GET /api/flashcards

Response:
{
  "success": true,
  "flashcards": [
    {
      "id": 1,
      "question": "What is...",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": 0
    }
  ]
}
```

## Troubleshooting

### "No flashcards generated"

**Possible causes**:
1. File is empty or unreadable
2. File format not supported
3. Text extraction failed

**Solutions**:
- Try a .txt file first
- Check file isn't corrupted
- Ensure file has readable text
- Check backend logs

### "Error processing files"

**Possible causes**:
1. File too large
2. Backend not running
3. Upload directory missing

**Solutions**:
```bash
# Check backend is running
curl http://localhost:5001/api/health

# Create uploads directory
mkdir -p uploads

# Restart backend
npm run server:dev
```

### "Flashcards are generic"

**Cause**: No OpenAI API key configured

**Solution**: 
- Add OpenAI API key to `.env` (see OPENAI_SETUP.md)
- Or accept basic flashcards (still useful!)

### File upload not working

**Check**:
1. Backend server is running on port 5001
2. `uploads/` directory exists
3. File size is reasonable (< 10MB)
4. File type is supported

## Best Practices

### For Best Results:

1. **Use clear, well-formatted documents**
   - Proper paragraphs
   - Clear headings
   - Complete sentences

2. **Optimal file size**
   - 1-10 pages ideal
   - Too short: Not enough content
   - Too long: May hit API limits

3. **Content type**
   - Educational material works best
   - Clear facts and concepts
   - Structured information

4. **Multiple files**
   - Upload related content together
   - System combines all text
   - Generates comprehensive flashcards

### Tips:

- 📝 Type topics even if uploading files (helps AI focus)
- 🎯 Upload focused content (one subject at a time)
- 🔄 You can always upload more files later
- 💾 Flashcards are saved in the session

## Examples

### Example 1: Study Notes
```
Upload: biology-notes.pdf
Topics: "Cell biology, mitochondria, photosynthesis"
Result: 10 flashcards about cell biology concepts
```

### Example 2: Textbook Chapter
```
Upload: chapter3-economics.docx
Topics: "Supply and demand, market equilibrium"
Result: 10 flashcards about economic principles
```

### Example 3: Multiple Files
```
Upload: 
  - lecture1.pdf
  - lecture2.pdf
  - summary.txt
Topics: "Machine learning basics"
Result: 10 flashcards covering all three sources
```

## Advanced Features

### Coming Soon:
- 📊 Choose number of flashcards (5, 10, 20)
- 🎚️ Difficulty level selection
- 🏷️ Topic-specific generation
- 📚 Save multiple flashcard sets
- 🔄 Regenerate flashcards
- 📤 Export flashcards

## Summary

✅ **Upload any PDF, Word, or text file**
✅ **Automatic text extraction**
✅ **AI-powered flashcard generation (with OpenAI)**
✅ **Basic flashcard generation (without OpenAI)**
✅ **Real-time processing**
✅ **Multiple file support**

**Try it now**: Upload `test-content.txt` to see it in action!

---

**Need help?** Check:
- `OPENAI_SETUP.md` - For AI integration
- `README.md` - For general setup
- Backend logs - For processing details
