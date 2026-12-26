import { getTopic, topicsCollection } from "../../../../lib/db";
import { parseTopic, isAdmin, fail } from "../../../../lib/api";

export async function GET(_req, { params }) {
  const topic = await getTopic((await params).slug);
  return topic ? Response.json(topic) : fail("Topic not found", 404);
}

export async function PUT(req, { params }) {
  if (!isAdmin(req)) return fail("Wrong or missing admin key", 401);
  const { slug } = await params;
  const body = await req.json().catch(() => null);
  const topic = parseTopic({ ...body, slug });
  if (!topic) return fail("Check the title, summary and sections", 400);
  const res = await (await topicsCollection()).replaceOne({ slug }, topic);
  return res.matchedCount ? Response.json(topic) : fail("Topic not found", 404);
}

export async function DELETE(req, { params }) {
  if (!isAdmin(req)) return fail("Wrong or missing admin key", 401);
  const { slug } = await params;
  const res = await (await topicsCollection()).deleteOne({ slug });
  return res.deletedCount ? Response.json({ deleted: slug }) : fail("Topic not found", 404);
}
