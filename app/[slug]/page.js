import { notFound } from "next/navigation";
import { getTopic } from "../../lib/db";
import PracticeLab from "../../components/PracticeLab";

function sectionId(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function Topic({ params }) {
  const { slug } = await params;
  const topic = await getTopic(slug);
  if (!topic) notFound();
  const exercises = topic.exercises || [];
  return (
    <article className="topic">
      <header className="topic-hero">
        <span className="eyebrow">Neural Atlas Course</span>
        <h1>{topic.title}</h1>
        <p>{topic.summary}</p>
        <div className="topic-stats">
          <span><strong>{topic.sections.length}</strong> concepts</span>
          <span><strong>{exercises.length}</strong> practice challenges</span>
        </div>
      </header>
      <div className="topic-layout">
        <aside className="topic-nav" aria-label="Course sections">
          <span>Course map</span>
          {topic.sections.map((s, i) => (
            <a key={s.h} href={`#${sectionId(s.h)}`}>
              <span>{String(i + 1).padStart(2, "0")}</span>{s.h}
            </a>
          ))}
        </aside>
        <div className="topic-content">
          {topic.sections.map((s, i) => (
            <section id={sectionId(s.h)} key={s.h}>
              <span className="section-index">{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
              {s.f && <pre><code>{s.f}</code></pre>}
            </section>
          ))}
          {exercises.length > 0 && (
            <section className="practice-section">
              <span className="eyebrow">Knowledge check</span>
              <h2>Practice lab</h2>
              <p>Test your understanding. Select an answer, then reveal the explanation.</p>
              <PracticeLab exercises={exercises} />
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
