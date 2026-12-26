import { MongoClient } from "mongodb";
import { topics as seed } from "./topics";

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Set MONGODB_URI in .env.local");
  const client = await new MongoClient(uri).connect();
  const col = client.db(process.env.MONGODB_DB || "neural_atlas").collection("topics");
  await col.createIndex({ slug: 1 }, { unique: true });
  await col.bulkWrite(seed.map((t) => ({
    updateOne: { filter: { slug: t.slug }, update: { $setOnInsert: t }, upsert: true }
  })));
  await Promise.all(seed.flatMap((topic) => [
    col.updateOne(
      { slug: topic.slug, exercises: { $exists: false } },
      { $set: { exercises: topic.exercises } }
    ),
    ...topic.sections.map((section) =>
      col.updateOne(
        { slug: topic.slug, "sections.h": { $ne: section.h } },
        { $push: { sections: section } }
      )
    )
  ]));
  return col;
}

// One shared connection, reused across requests and hot reloads
export function topicsCollection() {
  globalThis.topicsPromise ??= connect().catch((e) => {
    globalThis.topicsPromise = undefined;
    throw e;
  });
  return globalThis.topicsPromise;
}

const projection = { _id: 0 };
export const getTopics = async () =>
  (await topicsCollection()).find({}, { projection }).sort({ _id: 1 }).toArray();
export const getTopic = async (slug) =>
  (await topicsCollection()).findOne({ slug }, { projection });
