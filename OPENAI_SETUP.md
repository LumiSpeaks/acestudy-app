# 🤖 OpenAI Integration Setup (Optional)

## Overview

Acestudy can use OpenAI's GPT-3.5 to generate high-quality flashcards from your uploaded documents. This is **completely optional** - the app works without it by generating basic flashcards from your content.

## How It Works

### With OpenAI API Key:
- ✅ AI-generated flashcards from your documents
- ✅ Intelligent question generation
- ✅ Context-aware multiple choice options
- ✅ Better quality and variety

### Without OpenAI API Key:
- ✅ Basic flashcards generated from text
- ✅ Questions based on content sentences
- ✅ Still fully functional
- ✅ No cost

## Getting Your OpenAI API Key

### Step 1: Create OpenAI Account
1. Go to https://platform.openai.com/signup
2. Sign up with email or Google
3. Verify your email

### Step 2: Get API Key
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Give it a name (e.g., "Acestudy")
4. Copy the key (starts with `sk-...`)
5. **Important**: Save it somewhere safe - you can't see it again!

### Step 3: Add to Your App
1. Open your `.env` file in the project root
2. Add this line:
   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```
3. Save the file
4. Restart your backend server

## Cost Information

### Pricing (as of 2024)
- **GPT-3.5-Turbo**: ~$0.002 per 1,000 tokens
- **Average cost per study session**: $0.01 - $0.05
- **Free tier**: $5 credit for new accounts

### Example Costs
- 10 flashcards from 1 document: ~$0.02
- 100 study sessions: ~$2-5
- Very affordable for personal use!

## Configuration

### Your .env File Should Look Like:
```bash
PORT=5001
NODE_ENV=development
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx
```

### Testing the Integration

1. **Start your servers**:
   ```bash
   npm run dev          # Terminal 1
   npm run server:dev   # Terminal 2
   ```

2. **Upload a document** in the onboarding flow

3. **Check the backend logs** - you should see:
   ```
   Processing 1 file(s)...
   Extracted 1234 characters from document.pdf
   Generating flashcards from extracted text...
   ```

4. **If OpenAI is working**, you'll see AI-generated flashcards

5. **If no API key**, you'll see:
   ```
   No OpenAI API key found, generating basic flashcards from text...
   ```

## Supported File Types

The app can extract text from:
- ✅ `.txt` - Plain text files
- ✅ `.pdf` - PDF documents
- ✅ `.docx` - Microsoft Word documents
- ✅ `.doc` - Older Word documents

## Troubleshooting

### "Invalid API Key" Error
- Check that your key starts with `sk-`
- Make sure there are no extra spaces
- Verify the key is active at https://platform.openai.com/api-keys

### "Rate Limit" Error
- You've hit the free tier limit
- Add payment method or wait for reset
- App will fall back to basic flashcards

### "No flashcards generated"
- Check that your file has readable text
- Try a .txt file first to test
- Check backend logs for errors

### Backend Not Reading .env
- Make sure `.env` is in the project root (not in `server/`)
- Restart the backend server after adding the key
- Check for typos in variable name

## Alternative: Use Without OpenAI

The app works great without OpenAI! It will:
1. Extract text from your documents
2. Generate flashcards based on sentences
3. Create questions from key concepts
4. Still provide a full study experience

## Security Notes

⚠️ **Important**:
- Never commit your `.env` file to Git
- Never share your API key publicly
- The `.gitignore` file already excludes `.env`
- Rotate your key if accidentally exposed

## Need Help?

### Getting API Key Issues?
- Visit: https://help.openai.com/en/articles/4936850-where-do-i-find-my-api-key

### Billing Questions?
- Visit: https://platform.openai.com/account/billing

### Want to Skip OpenAI?
- Just don't add the API key - the app works fine without it!

## Summary

**To use OpenAI (optional)**:
1. Get API key from https://platform.openai.com/api-keys
2. Add to `.env`: `OPENAI_API_KEY=sk-your-key`
3. Restart backend server
4. Upload documents and enjoy AI-generated flashcards!

**To skip OpenAI**:
- Do nothing! The app generates flashcards automatically from your content.

---

**Current Status**: The app is fully functional with or without OpenAI integration.
