"use client";
import { useState } from "react";

export default function Neuron() {
  const [v, setV] = useState({ x1: 1, x2: 0.5, w1: 0.8, w2: -0.4, b: 0 });
  const z = v.w1 * v.x1 + v.w2 * v.x2 + v.b;
  const out = 1 / (1 + Math.exp(-z));
  const names = { x1: "Input x₁", x2: "Input x₂", w1: "Weight w₁", w2: "Weight w₂", b: "Bias b" };
  return (
    <section className="neuron" aria-label="Interactive neuron">
      <h2>Try a single neuron</h2>
      {Object.keys(names).map((k) => (
        <label key={k}>
          <span>{names[k]}</span>
          <input type="range" min="-3" max="3" step="0.1" value={v[k]}
            onChange={(e) => setV({ ...v, [k]: Number(e.target.value) })} />
          <code>{v[k].toFixed(1)}</code>
        </label>
      ))}
      <p><code>σ({z.toFixed(2)}) = {out.toFixed(3)}</code></p>
      <div className="bar"><div style={{ width: `${out * 100}%` }} /></div>
    </section>
  );
}
