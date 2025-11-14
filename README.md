# 📝 Student English Checker

A comprehensive web tool designed to help students improve their English writing through real-time analysis, AI-powered feedback, and automated checks.

## ✨ Features

### Writing Analysis
- **Real-time Statistics**: Word count, sentence count, paragraph count, reading time
- **Vocabulary Variety**: Measures unique word usage
- **Sentence Analysis**: Identifies long/short sentences that may need revision
- **Pattern Detection**: Finds repeated words and common sentence starters
- **Spell Check**: Basic spell checking using dictionary API (beta)

### AI-Powered Criteria Checker
- Add success criteria from your assignment
- Get AI feedback on whether your draft meets each criterion
- Receive improvement suggestions
- Powered by OpenAI GPT-4

### Student-Friendly Features
- **Autosave**: Your work is automatically saved to browser storage
- **Export Options**: Download as .txt or .json (with stats)
- **Visual Highlights**: Color-coded highlighting of potential issues
- **Dark Theme**: Easy on the eyes for late-night writing sessions
- **No Login Required**: Works completely in your browser

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- An OpenAI API key (for criteria checking feature)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mrobinson-12/thingo.git
   cd thingo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open the app**
   - Open `engeeshwork_criteria_spell_v2.html` in your web browser
   - The server runs on http://localhost:3000

## 📖 How to Use

### Basic Writing Check
1. Paste or type your draft in the text area
2. Click **"Check writing"** to analyze your text
3. Review the stats and highlighted issues in the right panel
4. Make improvements based on the feedback

### Success Criteria Check
1. Click **"Success criteria"** button
2. Add criteria from your assignment rubric (one at a time)
3. Click **"Check with AI"** to get feedback
4. Review whether each criterion is met and how to improve

### Saving Your Work
- Your draft is **automatically saved** in your browser
- Use **"Download as .txt"** for a plain text backup
- Use **"Download with stats (.json)"** to save with analysis data

### Clearing Your Work
- Click **"Clear & reset"** to start fresh
- You'll be asked to confirm before clearing

## 🎯 What This Tool Checks

### ✅ Things it's good at:
- Finding overly long or short sentences
- Spotting repeated words (like "very very")
- Identifying monotonous sentence starters
- Basic spelling issues
- Calculating readability metrics

### ⚠️ Things it doesn't replace:
- Grammar checkers like Grammarly
- Your teacher's feedback
- Peer review
- Your own careful proofreading

## 🔧 Development

### Project Structure
```
.
├── server.js                              # Express API server
├── engeeshwork_criteria_spell_v2.html     # Main frontend application
├── package.json                           # Node.js dependencies
├── .env                                   # Environment variables (create this)
└── README.md                              # This file
```

### Running in Development Mode
```bash
npm run dev
```

This starts the server with auto-reload on file changes.

## 🛡️ Privacy & Data

- **All text analysis happens locally** in your browser
- **AI checks** are sent to OpenAI's API (only when you click "Check with AI")
- **Your drafts** are stored only in your browser's local storage
- **No data is stored** on any server
- **No tracking or analytics** are used

## 💡 Tips for Students

1. **Write first, check later**: Focus on getting your ideas down before worrying about issues
2. **Don't rely on automation**: This tool helps spot issues, but you need to understand why they're issues
3. **Read aloud**: The best way to catch awkward phrasing is to read your work out loud
4. **Use criteria check wisely**: AI feedback is helpful but not perfect - use your judgment
5. **Save frequently**: While autosave is enabled, manually save important work too

## 🐛 Known Limitations

- Spell check uses a free dictionary API with rate limits
- AI criteria checking requires an OpenAI API key
- Works best with Chrome, Firefox, Safari, or Edge
- Local storage has size limits (~5-10MB depending on browser)

## 📄 License

MIT License - feel free to use this for educational purposes

## 🤝 Contributing

This is a student tool. If you have suggestions or find bugs, please open an issue!

---

**Built for students: structure, clarity, and less panic at 11:59 pm.** 🌙
