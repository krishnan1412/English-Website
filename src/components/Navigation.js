// src/components/Navigation.js
import React from "react";
import { NavLink } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import words from "../data/words";

export default function Navigation() {
  const { learnedWordIds } = useProgress();

  return (
    <header className="navbar">
      <div className="navbar-brand">🇺🇸 American English Learner</div>
      <nav className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink to="/words" className={({ isActive }) => (isActive ? "active" : "")}>
          Words
        </NavLink>
        <NavLink to="/practice" className={({ isActive }) => (isActive ? "active" : "")}>
          Practice
        </NavLink>
      </nav>
      <div className="navbar-progress">
        {learnedWordIds.length}/{words.length} learned
      </div>
    </header>
  );
}
