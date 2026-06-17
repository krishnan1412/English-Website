// src/pages/WordList.js
import React, { useState } from "react";
import words from "../data/words";
import WordCard from "../components/WordCard";

export default function WordList() {
  const [query, setQuery] = useState("");

  const filtered = words.filter((w) =>
    w.word.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="page word-list">
      <h1>Word Library</h1>
      <input
        type="text"
        placeholder="Search a word..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      <div className="card-grid">
        {filtered.map((word) => (
          <WordCard key={word.id} word={word} />
        ))}
        {filtered.length === 0 && <p>No words match "{query}".</p>}
      </div>
    </section>
  );
}
