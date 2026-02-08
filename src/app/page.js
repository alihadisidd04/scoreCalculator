// src/app/page.js
"use client";
import { useState } from "react";
import styles from "./scorer.module.css";

export default function Home() {
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [history, setHistory] = useState([]); // Undo history
  const handleScore = (val) => {
    if (wickets >= 10) return; // Game Over

    // 1. Update State
    if (val === "W") {
      setWickets(wickets + 1);
      setBalls(balls + 1);
    } else if (val === "WD" || val === "NB") {
      setScore(score + 1);
    } else {
      setScore(score + val);
      setBalls(balls + 1);
    }
    setHistory([...history, val]);
  };

  const undo = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];

    // Reverse the logic
    if (last === "W") {
      setWickets(wickets - 1);
      setBalls(balls - 1);
    } else if (last === "WD" || last === "NB") {
      setScore(score - 1);
    } else {
      setScore(score - last);
      setBalls(balls - 1);
    }
    setHistory(history.slice(0, -1));
  };

  const reset = () => {
    if (confirm("Start New Match?")) {
      setScore(0);
      setWickets(0);
      setBalls(0);
      setHistory([]);
    }
  };

  return (
    <div className={styles.container}>

      {/* 1. Scoreboard */}
      <div className={styles.scoreboard}>
        <div>
          <h1 className={styles.scoreMain}>
            {score}<span className={styles.wickets}>/{wickets}</span>
          </h1>
        </div>
        <div className={styles.stats}>
          <p style={{ color: '#888', fontSize: '12px' }}>OVERS</p>
          <p className={styles.overs}>
            {Math.floor(balls / 6)}.{balls % 6}
          </p>
        </div>
      </div>

      {/* 2. Keypad */}
      <div className={styles.grid}>
        <button className={styles.btn} onClick={() => handleScore(1)}>1</button>
        <button className={styles.btn} onClick={() => handleScore(2)}>2</button>
        <button className={styles.btn} onClick={() => handleScore(3)}>3</button>
        <button className={styles.btn} onClick={() => handleScore(4)}>4</button>
        <button className={styles.btn} onClick={() => handleScore(6)}>6</button>
        <button className={styles.btn} onClick={() => handleScore(0)}>•</button>

        <button className={`${styles.btn} ${styles.btnWide}`} onClick={() => handleScore("WD")}>WD</button>
        <button className={`${styles.btn} ${styles.btnNb}`} onClick={() => handleScore("NB")}>NB</button>
        <button className={`${styles.btn} ${styles.btnOut}`} onClick={() => handleScore("W")}>OUT</button>
      </div>

      {/* 3. Controls */}
      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={undo}>↩ Undo</button>
        <button className={`${styles.controlBtn} ${styles.reset}`} onClick={reset}>↻ Reset</button>
      </div>

    </div>
  );
}