const text = (v) => (typeof v === "string" ? v.trim() : "");

export function parseTopic(body) {
  const slug = text(body?.slug), title = text(body?.title), summary = text(body?.summary);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || ["admin", "api"].includes(slug)) return null;
  if (!title || !summary || !Array.isArray(body.sections)) return null;
  const sections = body.sections.map((s) => ({ h: text(s?.h), p: text(s?.p), f: text(s?.f) }));
  if (sections.some((s) => !s.h || !s.p)) return null;
  return { slug, title, summary, sections };
}

export const isAdmin = (req) =>
  Boolean(process.env.ADMIN_KEY) && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;

export const fail = (error, status) => Response.json({ error }, { status });
