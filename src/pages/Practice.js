// src/pages/Practice.js
import React from "react";
import words from "../data/words";
import SentenceExercise from "../components/SentenceExercise";
import { useProgress } from "../context/ProgressContext";

export default function Practice() {
  const { completedExerciseIds } = useProgress();
  const remaining = words.length - completedExerciseIds.length;

  return (
    <section className="page practice">
      <h1>Practice</h1>
      <p className="subtitle">
        {remaining === 0
          ? "You've completed every exercise. Great work!"
          : `${remaining} exercise${remaining === 1 ? "" : "s"} left to complete.`}
      </p>

      <div className="exercise-list">
        {words.map((word) => (
          <SentenceExercise key={word.id} word={word} />
        ))}
      </div>
    </section>
  );
}
