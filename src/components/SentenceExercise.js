// src/components/SentenceExercise.js
import React, { useState } from "react";
import { useProgress } from "../context/ProgressContext";

// Renders a fill-in-the-blank exercise for one word.
// word.exercise looks like:
// { type: "fill-blank", sentence: "...___...", answer: "awesome", options: [...] }
export default function SentenceExercise({ word }) {
  const { completedExerciseIds, completeExercise } = useProgress();
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null); // "correct" | "incorrect" | null

  const alreadyCompleted = completedExerciseIds.includes(word.id);
  const [sentenceStart, sentenceEnd] = word.exercise.sentence.split("___");

  function handleChoose(option) {
    setSelected(option);
    const isCorrect = option.toLowerCase() === word.exercise.answer.toLowerCase();
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) {
      completeExercise(word.id);
    }
  }

  function handleRetry() {
    setSelected(null);
    setFeedback(null);
  }

  return (
    <div className="exercise-card">
      <h4>{word.word}</h4>
      <p className="exercise-sentence">
        {sentenceStart}
        <span className="blank">{selected ? selected : "____"}</span>
        {sentenceEnd}
      </p>

      <div className="exercise-options">
        {word.exercise.options.map((option) => (
          <button
            key={option}
            onClick={() => handleChoose(option)}
            disabled={feedback === "correct"}
            className={
              selected === option
                ? feedback === "correct"
                  ? "option correct"
                  : "option incorrect"
                : "option"
            }
          >
            {option}
          </button>
        ))}
      </div>

      {feedback === "correct" && (
        <p className="feedback success">✓ Correct! "{word.word}" used the right way.</p>
      )}
      {feedback === "incorrect" && (
        <div className="feedback error">
          <p>Not quite — try again.</p>
          <button onClick={handleRetry} className="btn-link">
            Retry
          </button>
        </div>
      )}
      {alreadyCompleted && !feedback && (
        <p className="feedback success">✓ You already completed this one.</p>
      )}
    </div>
  );
}
