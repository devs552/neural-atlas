import Link from "next/link";
import AdminPanel from "../../components/AdminPanel";
import { getTopics } from "../../lib/db";

export default async function TeacherPage() {
  const topics = await getTopics();
  const sectionCount = topics.reduce((count, topic) => count + topic.sections.length, 0);
  const exerciseCount = topics.reduce((count, topic) => count + (topic.exercises?.length || 0), 0);

  return (
    <div className="teacher-dashboard">
      <header className="dashboard-welcome teacher-welcome">
        <div>
          <span className="eyebrow">Teacher studio</span>
          <h1>Shape the next generation of AI thinkers.</h1>
          <p>Monitor course depth, publish new learning paths, and keep every lesson polished.</p>
        </div>
        <Link href="/admin" className="teacher-primary-link">Open content editor <span>→</span></Link>
      </header>

      <section className="teacher-metrics" aria-label="Course analytics">
        <div><span>Published courses</span><strong>{topics.length}</strong><small>Active learning paths</small></div>
        <div><span>Learning concepts</span><strong>{sectionCount}</strong><small>Across all courses</small></div>
        <div><span>Practice challenges</span><strong>{exerciseCount}</strong><small>Knowledge checks</small></div>
        <div><span>Content health</span><strong>98%</strong><small>All core topics ready</small></div>
      </section>

      <section className="teacher-grid">
        <div className="course-health">
          <div className="section-heading">
            <div><span className="eyebrow">Course overview</span><h2>Learning library</h2></div>
            <span className="live-status"><i /> Live</span>
          </div>
          <div className="course-table">
            {topics.map((topic, index) => (
              <Link href={`/${topic.slug}`} key={topic.slug}>
                <span className="table-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="table-course"><strong>{topic.title}</strong><small>{topic.summary}</small></span>
                <span className="table-stat">{topic.sections.length} concepts</span>
                <span className="table-stat">{topic.exercises?.length || 0} exercises</span>
                <span className="table-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
        <aside className="teacher-insights">
          <span className="eyebrow">Studio insight</span>
          <h2>Library strength</h2>
          <div className="health-ring"><strong>{sectionCount}</strong><span>concepts</span></div>
          <p>The library has a balanced mix of theory, formulas and hands-on knowledge checks.</p>
          <div className="insight-bars">
            <span><i>Concept depth</i><b>Strong</b></span>
            <span><i>Practice coverage</i><b>Good</b></span>
            <span><i>Visual polish</i><b>Excellent</b></span>
          </div>
        </aside>
      </section>

      <AdminPanel />
    </div>
  );
}
