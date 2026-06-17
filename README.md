# American English Learner

A small React 18 app for learning everyday American English words: meaning,
example sentences, and a fill-in-the-blank exercise for each word.

## Setup

1. Make sure Node.js 16+ is installed.
2. Unzip the project, then in the project folder run:
   ```
   npm install
   npm start
   ```
3. Open http://localhost:3000

## Project structure

```
src/
  components/
    Navigation.js       -- top nav bar + learned-word counter
    Footer.js
    WordCard.js          -- one word: meaning + examples + "mark learned"
    SentenceExercise.js  -- fill-in-the-blank exercise for one word
  pages/
    Home.js               -- landing page + progress summary
    WordList.js            -- searchable grid of all WordCards
    Practice.js             -- all exercises in one place
  context/
    ProgressContext.js  -- global state: learned words + completed exercises
  data/
    words.js              -- the content bank (word, meaning, examples, exercise)
  App.js                   -- routes (react-router-dom)
  App.css
  index.js
```

## How state management works

`ProgressContext.js` holds two pieces of state in a `useReducer`:
`learnedWordIds` and `completedExerciseIds`. It's wrapped around the whole
app in `App.js`, so any component can call `useProgress()` to read or update
progress without prop-drilling. Progress is saved to `localStorage`, so it
survives a page refresh.

## Extending the app

- **More exercise types**: add a `type` field to a word's `exercise` object
  (e.g. `"build-sentence"`) and branch on it inside `SentenceExercise.js` to
  render a drag-to-reorder or typed-answer exercise instead of multiple choice.
- **Quizzes**: add a `Quiz.js` page that randomly samples N words from
  `data/words.js` and scores the user at the end, reusing `SentenceExercise`.
- **Progress dashboard**: a `Dashboard.js` page with a chart (e.g. using
  `recharts`) of words learned per day, streaks, or weakest words (ones
  re-attempted most before getting correct).
- **Audio pronunciation**: add an `audioUrl` field per word and a small
  speaker-icon button using the Web Speech API (`speechSynthesis.speak`) for
  zero-asset text-to-speech.
- **Categories/levels**: tag each word with `level: "beginner" | "intermediate"`
  and `category: "idiom" | "slang" | "phrasal verb"`, then add filter
  dropdowns to `WordList.js`.
- **Backend sync**: swap the `localStorage` calls in `ProgressContext.js`
  for API calls so progress syncs across devices once a user logs in.
