// src/pages/Home.js
import React from "react";
import { Link } from "react-router-dom";
import words from "../data/words";
import { useProgress } from "../context/ProgressContext";

export default function Home() {
  const { learnedWordIds, completedExerciseIds } = useProgress();

  return (
    <section className="page home">
      <h1>Learn American English, one word at a time</h1>
      <p className="subtitle">
        Real words and phrases Americans use every day — with meanings, example
        sentences, and quick practice exercises.
      </p>

      <div className="progress-summary">
        <div className="stat">
          <span className="stat-number">{learnedWordIds.length}</span>
          <span className="stat-label">/ {words.length} words learned</span>
        </div>
        <div className="stat">
          <span className="stat-number">{completedExerciseIds.length}</span>
          <span className="stat-label">/ {words.length} exercises completed</span>
        </div>
      </div>

      <div className="home-actions">
        <Link to="/words" className="btn-primary">
          Browse Words
        </Link>
        <Link to="/practice" className="btn-secondary">
          Start Practicing
        </Link>
      </div>
    </section>
  );
}
