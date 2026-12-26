"use client";

import { useState } from "react";

export default function PracticeLab({ exercises }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});

  function select(exerciseIndex, optionIndex) {
    setAnswers({ ...answers, [exerciseIndex]: optionIndex });
    setChecked({ ...checked, [exerciseIndex]: false });
  }

  function check(exerciseIndex) {
    setChecked({ ...checked, [exerciseIndex]: true });
  }

  return (
    <div className="practice-list">
      {exercises.map((exercise, exerciseIndex) => {
        const selected = answers[exerciseIndex];
        const isChecked = checked[exerciseIndex];
        const isCorrect = selected === exercise.answer;
        return (
          <div className="practice-card" key={exercise.q}>
            <span className="practice-label">Challenge {exerciseIndex + 1}</span>
            <h3>{exercise.q}</h3>
            <div className="practice-options">
              {exercise.options.map((option, optionIndex) => (
                <button
                  type="button"
                  className={selected === optionIndex ? "selected" : ""}
                  key={option}
                  onClick={() => select(exerciseIndex, optionIndex)}
                  aria-pressed={selected === optionIndex}
                >
                  <span>{String.fromCharCode(65 + optionIndex)}</span>
                  {option}
                </button>
              ))}
            </div>
            <div className="practice-actions">
              <button
                type="button"
                className="check-button"
                disabled={selected === undefined}
                onClick={() => check(exerciseIndex)}
              >
                Check answer
              </button>
              {isChecked && (
                <p className={isCorrect ? "answer correct" : "answer incorrect"} role="status">
                  <strong>{isCorrect ? "Correct" : "Try again"}.</strong> {exercise.explain}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
