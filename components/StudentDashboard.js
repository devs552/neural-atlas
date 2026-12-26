"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const initialProgress = [32, 18, 46];

export default function StudentDashboard({ topics }) {
  const [progress, setProgress] = useState(initialProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("neural-atlas-progress") || "null");
      if (Array.isArray(saved) && saved.length === topics.length) setProgress(saved);
    } catch {
      localStorage.removeItem("neural-atlas-progress");
    }
    setReady(true);
  }, [topics.length]);

  useEffect(() => {
    if (ready) localStorage.setItem("neural-atlas-progress", JSON.stringify(progress));
  }, [progress, ready]);

  const average = useMemo(
    () => Math.round(progress.reduce((total, value) => total + value, 0) / progress.length),
    [progress]
  );

  function advance(index) {
    setProgress((current) => current.map((value, courseIndex) =>
      courseIndex === index ? Math.min(100, value + 10) : value
    ));
  }

  return (
    <div className="student-dashboard">
      <header className="dashboard-welcome">
        <div>
          <span className="eyebrow">Student workspace</span>
          <h1>Build your neural intuition.</h1>
          <p>Continue your learning path, practise core ideas, and track your momentum.</p>
        </div>
        <div className="student-avatar" aria-label="Student profile">S</div>
      </header>

      <section className="student-stats" aria-label="Learning overview">
        <div>
          <span>Overall progress</span>
          <strong>{average}%</strong>
          <div className="mini-progress"><i style={{ width: `${average}%` }} /></div>
        </div>
        <div>
          <span>Courses active</span>
          <strong>{topics.length}</strong>
          <small>All learning paths</small>
        </div>
        <div>
          <span>Practice streak</span>
          <strong>7 days</strong>
          <small>Personal best: 12</small>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Your learning paths</span>
            <h2>Continue learning</h2>
          </div>
          <span className="heading-note">Progress saves on this device</span>
        </div>
        <div className="student-course-grid">
          {topics.map((topic, index) => (
            <article className="student-course-card" key={topic.slug}>
              <div className="course-orbit" aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <span className="course-status">{progress[index] === 100 ? "Completed" : "In progress"}</span>
              <h3>{topic.title}</h3>
              <p>{topic.summary}</p>
              <div className="course-progress-row">
                <span>{progress[index]}%</span>
                <div className="mini-progress"><i style={{ width: `${progress[index]}%` }} /></div>
              </div>
              <div className="course-card-actions">
                <Link href={`/${topic.slug}`}>Continue <span aria-hidden="true">→</span></Link>
                <button type="button" onClick={() => advance(index)} disabled={progress[index] === 100}>
                  +10%
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="daily-focus">
        <div>
          <span className="eyebrow">Today's focus</span>
          <h2>Strengthen your recall</h2>
          <p>Complete one practice challenge from each course to reinforce the concepts you have learned.</p>
        </div>
        <Link href="/machine-learning">Start practice <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}
