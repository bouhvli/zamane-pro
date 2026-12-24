/**
 * pnpm images:orphans (§8): lists the app's Cloudinary photos (zamane/{spaceId}/…) that no goal, trip or note uses:
 * uploads abandoned before saving, and deletions that failed.
 *   --delete          deletes them, delivery copies included
 *   --unknown-spaces  with --delete, also those of spaces that aren't in this database. Only when DATABASE_URL is the
 *                     only database that uses this Cloudinary account: to a dev branch, every production photo
 *                     looks like that.
 * Photos younger than 30 days are left alone: a draft on someone's phone may still hold them.
 */
import { sql } from "drizzle-orm";
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { dbFor } from "../src/worker/db/client.ts";
import { getConfig, type AppConfig } from "../src/worker/env.ts";
import { destroyAsset } from "../src/worker/services/cloudinary.ts";

const MIN_AGE_DAYS = 30;

export interface Photo {
  publicId: string;
  createdAt: string;
}

export function sortOrphans(
  photos: readonly Photo[],
  used: ReadonlySet<string>,
  spaces: ReadonlySet<string>,
  now: Date,
): { orphans: string[]; unknownSpace: string[] } {
  const orphans: string[] = [];
  const unknownSpace: string[] = [];
  const before = now.getTime() - MIN_AGE_DAYS * 86_400_000;
  for (const p of photos) {
    const spaceId = /^zamane\/([^/]+)\/./.exec(p.publicId)?.[1];
    if (!spaceId || used.has(p.publicId) || new Date(p.createdAt).getTime() > before) continue;
    (spaces.has(spaceId) ? orphans : unknownSpace).push(p.publicId);
  }
  return { orphans, unknownSpace };
}

async function listPhotos(config: AppConfig): Promise<Photo[]> {
  const auth = Buffer.from(`${config.CLOUDINARY_API_KEY}:${config.CLOUDINARY_API_SECRET}`).toString("base64");
  const out: Photo[] = [];
  let cursor: string | undefined;
  do {
    const q = new URLSearchParams({
      prefix: "zamane/",
      max_results: "500",
      ...(cursor ? { next_cursor: cursor } : {}),
    });
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${config.CLOUDINARY_CLOUD_NAME}/resources/image/upload?${q}`,
      { headers: { Authorization: `Basic ${auth}` } },
    );
    if (!res.ok) throw new Error(`Cloudinary answered ${res.status}`);
    const page = (await res.json()) as {
      resources: { public_id: string; created_at: string }[];
      next_cursor?: string;
    };
    out.push(...page.resources.map((r) => ({ publicId: r.public_id, createdAt: r.created_at })));
    cursor = page.next_cursor;
  } while (cursor);
  return out;
}

async function main() {
  if (existsSync(".env")) process.loadEnvFile(".env");
  const config = getConfig(process.env);
  if (!config.uploadsEnabled) {
    console.log("images:orphans: the Cloudinary keys aren't set. Nothing to scan.");
    return;
  }
  // The photos first: one saved between the two reads then counts as used.
  const photos = await listPhotos(config);
  const db = dbFor(config.DATABASE_URL);
  const used = await db.execute<{ id: string }>(sql`
    select cover->>'publicId' as id from goals where cover is not null
    union select cover->>'publicId' from trips where cover is not null
    union select image->>'publicId' from goal_note_blocks where image is not null`);
  const spaces = await db.execute<{ id: string }>(sql`select id from spaces`);
  const { orphans, unknownSpace } = sortOrphans(
    photos,
    new Set(used.rows.map((r) => r.id)),
    new Set(spaces.rows.map((r) => r.id)),
    new Date(),
  );
  console.log(`images:orphans: ${photos.length} photos, ${orphans.length} unused.`);
  for (const id of orphans) console.log(`  ${id}`);
  if (unknownSpace.length) {
    console.log(
      `${unknownSpace.length} more belong to spaces that aren't in this database (deleted, or another one's):`,
    );
    for (const id of unknownSpace) console.log(`  ${id}`);
  }
  if (!process.argv.includes("--delete")) return;
  const doomed = process.argv.includes("--unknown-spaces") ? [...orphans, ...unknownSpace] : orphans;
  for (const id of doomed) await destroyAsset(config, id);
  console.log(`Deleted ${doomed.length}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((e: unknown) => {
    console.error(`images:orphans: ${e instanceof Error ? e.message : "unknown error"}`);
    process.exit(1);
  });
}
