import { getTopics, topicsCollection } from "../../../lib/db";
import { parseTopic, isAdmin, fail } from "../../../lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getTopics());
}

export async function POST(req) {
  if (!isAdmin(req)) return fail("Wrong or missing admin key", 401);
  const topic = parseTopic(await req.json().catch(() => null));
  if (!topic) return fail("Check the slug, title, summary and sections", 400);
  try {
    await (await topicsCollection()).insertOne({ ...topic });
  } catch (e) {
    if (e.code === 11000) return fail("That slug already exists", 409);
    throw e;
  }
  return Response.json(topic, { status: 201 });
}
