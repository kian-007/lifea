import React from "react";
import "./App.css";
import {
  Layots,
  Home,
  About,
  MusicPage,
  Contact,
  Projects,
} from "./components";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MusicProvider, useMusic } from "./contexts/musicContext";

const API_URL = import.meta.env.VITE_API_URL;

function Player() {
  const { current } = useMusic();

  if (!current) return null;

  return (
    <div className="player">
      <p>Now playing: {current}</p>
      <audio
        controls
        autoPlay
        src={`${API_URL}/music/${encodeURIComponent(current)}`}
      />
    </div>
  );
}

function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <div className="app">
          <Layots>
            <Routes>
              <Route path="/home?" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/music" element={<MusicPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/projects" element={<Projects />} />
            </Routes>
            <Player />
          </Layots>
        </div>
      </BrowserRouter>
    </MusicProvider>
  );
}

export default App;
