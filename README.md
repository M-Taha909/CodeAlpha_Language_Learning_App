# CodeAlpha_LanguageLearningApp

Language Learning App developed as Task 4 for the CodeAlpha Application Development Internship.

## Overview
This project is an interactive, multi-language study application created to help learners master foundational vocabulary, common expressions, and sentence patterns in Chinese (Mandarin), Japanese, and Korean. The application houses a curated curriculum of 150 practical terms (50 per language) structured across seven functional categories.

The platform provides dual-engine audio pronunciation, an interactive flashcard study mode, a live-searchable dictionary reference, a randomized practice quiz engine, and a progress tracking dashboard that saves learning statistics locally. Built with a mobile-first app frame, the application functions both as a desktop web app and as an installable Progressive Web App (PWA) on mobile devices.

## Features
- Multi-language study support for Chinese (Mandarin), Japanese, and Korean.
- 150 comprehensive curriculum entries (50 per language) spanning seven categories:
  - Greetings & Polite Expressions
  - Numbers, Days & Time
  - Food, Drinks & Dining
  - Daily Life & Common Objects
  - Travel, Transport & Directions
  - Health & Emergency
  - Grammar, Particles & Sentence Patterns
- Complete card details:
  - Native script (Chinese Hanzi, Japanese Kanji/Kana, Korean Hangul)
  - Phonetic readings (Pinyin for Chinese, Romaji for Japanese, Revised Romanization for Korean)
  - Accurate English translation
  - Contextual example sentences
- Audio pronunciation player:
  - Bundled library of 150 offline native audio clips for instant pronunciation without internet connectivity.
  - Automatic fallback to browser SpeechSynthesis engine.
- Interactive Study Modes:
  - Flashcard Deck View: Reveal meaning toggle, previous/next card navigation, and "Mark Mastered" tracking.
  - Full Dictionary View: Collapsible directory with search filter across scripts, readings, and translations.
- Practice Quiz Engine:
  - 10-question randomized multiple choice tests.
  - Real-time correctness validation and immediate score calculation.
- Progress & Analytics Dashboard:
  - Language breakdown counters displaying mastered item totals (out of 50 per language).
  - Quizzes completed counter and historical average score percentage.
  - Saved list of mastered terms with one-click data reset option.
- Mobile PWA Architecture:
  - Mobile frame layout with top progress gauge and bottom navigation bar.
  - Offline support via service worker and installable application manifest.

## Project Structure
```text
CodeAlpha_LanguageLearningApp/
├── .github/workflows/
│   └── build-apk.yml     # Automated offline APK build workflow
├── audio/                # 150 offline native pronunciation audio files
├── index.html            # App frame, study views, quiz screens, and navigation
├── style.css             # Mobile layout styling, card layouts, and bottom navigation
├── script.js             # Curriculum database (150 terms), audio engine, and quiz logic
├── manifest.json         # PWA configuration for mobile installation
├── sw.js                 # Service worker for offline asset caching
├── icon-192.png          # 192x192 app icon
├── icon-512.png          # 512x512 app icon
├── screenshot-mobile.png # Mobile viewport preview
├── screenshot-desktop.png# Desktop viewport preview
└── README.md             # Project documentation
```

## Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla ES6)
- HTML5 Audio & Web Speech API
- Browser LocalStorage API
- Service Worker & Web App Manifest

## Getting Started

### Running Locally (Web)
1. Clone or download this repository:
   ```bash
   git clone https://github.com/your-username/CodeAlpha_LanguageLearningApp.git
   ```
2. Open the project folder:
   ```bash
   cd CodeAlpha_LanguageLearningApp
   ```
3. Open `index.html` in any web browser (Chrome, Edge, Firefox, Safari). No compilation or external dependencies are required.

### Running on Mobile (PWA)
1. Enable GitHub Pages in your repository settings (Settings > Pages > Branch: main).
2. Visit the live URL from your smartphone's browser.
3. Select "Add to Home Screen" or "Install App" from the browser menu.
4. The application will install as a native-style mobile app with its own icon and full-screen interface.
