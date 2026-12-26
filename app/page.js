import Link from "next/link";
import { getTopics } from "../lib/db";

export default async function Home() {
  const topics = await getTopics();
  return (
    <>
      <div className="portal-hero">
        <div className="portal-copy">
          <span className="eyebrow">The intelligent learning universe</span>
          <h1>Learn AI by seeing how it thinks.</h1>
          <p>A premium, interactive learning workspace for students and teachers exploring machine learning, generative AI and neural networks.</p>
          <div className="portal-actions">
            <Link href="/student">Enter student workspace <span>→</span></Link>
            <Link href="/teacher" className="secondary">Open teacher studio <span>→</span></Link>
          </div>
        </div>
        <div className="portal-orb" aria-hidden="true">
          <div className="orb-core"><span>AI</span></div>
          <i className="orbit orbit-one" />
          <i className="orbit orbit-two" />
          <i className="orbit orbit-three" />
        </div>
      </div>
      <section className="portal-courses">
        <div className="section-heading">
          <div><span className="eyebrow">Explore the atlas</span><h2>Three paths. One connected system.</h2></div>
          <p>From first principles to modern architectures.</p>
        </div>
        <ul className="index">
        {topics.map((t, i) => (
          <li key={t.slug}>
            <Link href={`/${t.slug}`}>
              <span className="course-number">Course {i + 1}</span>
              <h2>{t.title}</h2>
              <p>{t.summary}</p>
              <span className="course-link">Explore topic <span aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
        </ul>
      </section>
    </>
  );
}
