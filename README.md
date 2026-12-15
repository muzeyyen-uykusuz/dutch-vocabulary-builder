# Dutch Vocabulary Builder

An interactive web app for learning Dutch vocabulary, structured by CEFR level and topic, with audio pronunciation, spaced repetition and personalised stories.

**2,500+ words · 255 categories · CEFR levels A1 to C1 · Turkish and English interface**

## Why I built it

As a Dutch learner, I wanted a vocabulary tool that follows a clear path from beginner to advanced, lets me study by topic, and makes me practise each word until I truly know it. I could not find one that did all of this the way I wanted, so I designed and built my own.

## Key features

### Structured learning path
- 255 categories ordered from A1 to C1, covering everyday topics as well as grammar (verbs, prepositions, conjunctions)
- Progress shown per category and per level

### Word cards
- Each card shows the Dutch word with its article (*de* or *het*, colour coded), IPA pronunciation, a picture, the translation and an example sentence
- The word is spoken automatically when the card appears
- Verbs include their present tense conjugation and past tense form
- Prepositions use custom drawings that show their meaning visually

### Practice until mastery
- New words are taught in small groups of about three, each followed by a quiz
- Four question types: meaning, reverse translation, listening and fill in the blank
- Wrong answers return to the end of the queue until answered correctly
- A word counts as learned after five correct answers
- Wrong options come from the same category, so quizzes stay challenging

### Spaced repetition and review
- Each word returns for review at increasing intervals (from hours up to 120 days)
- Forgetting a learned word moves it back into active learning
- A separate "Difficult words" mode focuses on the words missed most often

### Personalised stories
- Short Dutch stories are built only from the words the learner has already studied
- Tap any word to see its meaning and hear it, listen to the whole story, or show the translation
- A practice mode turns the story into fill in the blank exercises

### Motivation
- Daily streak with a weekly overview
- A reminder card when the streak is at risk and a welcome back message after a break

### Works like a phone app
- Can be installed on a phone's home screen and works offline once installed
- Interface available in Turkish and English
- Progress is saved on the device, no account needed

## Product decisions

| Decision | Reason |
|---|---|
| No flip cards: everything on one card | Learners see the word, sound, picture and meaning together, which supports faster recall |
| Audio plays automatically | Pronunciation is learned from the first exposure, without an extra tap |
| Five correct answers to learn a word | One correct answer can be a lucky guess; repetition builds lasting memory |
| Stories use only studied words | Reading stays achievable and reinforces what the learner already knows |

## Roadmap

- [x] Learning path from A1 to C1
- [x] Word cards with audio, pictures and conjugations
- [x] Quizzes, spaced repetition and difficult words review
- [x] Personalised stories with practice mode
- [x] Daily streak and installable offline app
- [ ] Expand C1 content and add C2
- [ ] Daily practice reminders (phone notifications)
- [ ] Public release
- [ ] Native mobile app

## Project structure

| File | Purpose |
|---|---|
| `index.html` | The app: screens, learning logic, quizzes, spaced repetition and streak |
| `words.js` | All categories and words with translations, examples and conjugations |
| `stories.js` | Sentence patterns used to build personalised stories |
| `pictures.js` | Drawings for prepositions |
| `sw.js` | Offline support |
| `manifest.webmanifest` | Settings for installing the app on a phone |
| `voice-check.html` | Helper page to check which Dutch voices a browser has |

## Running it

Built with plain HTML, CSS and JavaScript, with no framework or backend. Open `index.html` in a browser to use it. Pronunciation uses the browser's built in Dutch voice; `voice-check.html` shows whether one is available.
