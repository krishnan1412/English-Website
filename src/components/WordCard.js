// src/components/WordCard.js
import React from "react";
import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";

export default function WordCard({ word }) {
  const { learnedWordIds, markLearned, unmarkLearned } = useProgress();
  const isLearned = learnedWordIds.includes(word.id);

  function toggleLearned() {
    isLearned ? unmarkLearned(word.id) : markLearned(word.id);
  }

  return (
    <article className={`word-card ${isLearned ? "learned" : ""}`}>
      <div className="word-card-header">
        <h3>{word.word}</h3>
        <span className="pos-tag">{word.partOfSpeech}</span>
      </div>

      <p className="pronunciation">{word.pronunciation}</p>
      <p className="meaning">{word.meaning}</p>

      <ul className="examples">
        {word.examples.map((sentence, i) => (
          <li key={i}>{sentence}</li>
        ))}
      </ul>

      <div className="word-card-actions">
        <button onClick={toggleLearned} className={isLearned ? "btn-secondary" : "btn-primary"}>
          {isLearned ? "✓ Learned" : "Mark as Learned"}
        </button>
        <Link to="/practice" className="btn-link">
          Practice this word →
        </Link>
      </div>
    </article>
  );
}
