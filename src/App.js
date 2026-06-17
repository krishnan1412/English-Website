// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import WordList from "./pages/WordList";
import Practice from "./pages/Practice";
import { ProgressProvider } from "./context/ProgressContext";

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/words" element={<WordList />} />
            <Route path="/practice" element={<Practice />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </ProgressProvider>
  );
}
