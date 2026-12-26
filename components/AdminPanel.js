"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const fields = {
  key: "Teacher access key",
  slug: "Course slug",
  title: "Course title",
  summary: "Course summary",
  h: "Section heading",
  p: "Section content",
  f: "Formula (optional)"
};

export default function AdminPanel() {
  const [values, setValues] = useState({});
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function send(method) {
    const { key = "", slug = "", title, summary, h, p, f } = values;
    const url = method === "POST" ? "/api/topics" : `/api/topics/${encodeURIComponent(slug)}`;
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", "x-admin-key": key },
        body: method === "POST"
          ? JSON.stringify({ slug, title, summary, sections: [{ h, p, f }] })
          : undefined
      });
      const data = await res.json();
      setMessage(res.ok
        ? method === "POST" ? "Course published successfully." : "Course removed successfully."
        : data.error);
      if (res.ok) router.refresh();
    } catch {
      setMessage("The request failed. Check the server log.");
    }
  }

  return (
    <section className="studio-editor">
      <div className="studio-editor-head">
        <div>
          <span className="eyebrow">Content control</span>
          <h2>Publish a course</h2>
          <p>Create a new course or remove one by its URL slug.</p>
        </div>
        <span className="secure-badge">Secure key required</span>
      </div>
      <div className="studio-form">
        {Object.entries(fields).map(([name, label]) => {
          const Tag = name === "p" ? "textarea" : "input";
          return (
            <label key={name} className={name === "p" ? "wide-field" : ""}>
              <span>{label}</span>
              <Tag
                type={name === "key" ? "password" : undefined}
                value={values[name] || ""}
                onChange={(event) => setValues({ ...values, [name]: event.target.value })}
                placeholder={name === "slug" ? "computer-vision" : ""}
              />
            </label>
          );
        })}
      </div>
      <div className="studio-actions">
        <button type="button" onClick={() => send("POST")}>Publish course</button>
        <button type="button" className="danger-button" onClick={() =>
          confirm(`Delete "${values.slug}"?`) && send("DELETE")
        }>Remove by slug</button>
      </div>
      <p className="studio-message" role="status">{message}</p>
    </section>
  );
}
