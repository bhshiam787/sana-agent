import { db, t, eq } from "./db.ts";
import { countryAllowed } from "./professors.ts";

/**
 * Finders often return the same programme under different URLs and wordings
 * ("CYBERSURE – Erasmus Mundus Joint Master…" / "CYBERSURE Erasmus Mundus Master's…").
 * Two positions are the same when their titles share most significant words,
 * they don't name different programme acronyms, and they are not at different universities.
 */

const STOP = new Set(
  ("the and for with from into of in on at to an a by or via " +
    "program programme programs programmes scholarship scholarships fellowship fellowships graduate grad " +
    "international fully funded funding joint master masters phd degree student students studentship studentships " +
    "position positions opening openings entry intake cycle fall spring autumn winter call round " +
    "erasmus mundus university universities").split(" "),
);
// Capitalised words that are not programme names.
const NOT_ACRONYM = new Set(["PHD", "MSC", "MRES", "MPHIL", "MSE", "MASC", "USA", "UKRI", "CDT", "DTP", "EECS", "CSE", "ECE", "RTP"]);

export const titleTokens = (title: string) =>
  new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter((w) => w.length >= 3 && !STOP.has(w) && !/^\d+$/.test(w)),
  );

const acronyms = (title: string) =>
  new Set((title.match(/\b[A-Z][A-Z0-9]{2,}\b/g) ?? []).filter((a) => !NOT_ACRONYM.has(a)));

export type PosKey = { id?: number; title: string; kind: string; universityId: number | null; country: string | null };

const group = (kind: string) => (kind === "phd" || kind === "ra" ? "phd" : "masters");

export function samePosition(a: PosKey, b: PosKey) {
  if (group(a.kind) !== group(b.kind)) return false;
  if (a.universityId && b.universityId && a.universityId !== b.universityId) return false;
  // A PhD at a known university is only compared with PhDs at the same university.
  if (group(a.kind) === "phd" && (a.universityId || b.universityId) && a.universityId !== b.universityId) return false;
  const ac = acronyms(a.title),
    bc = acronyms(b.title);
  if (ac.size && bc.size && ![...ac].some((x) => bc.has(x))) return false;
  const ta = titleTokens(a.title),
    tb = titleTokens(b.title);
  const shared = [...ta].filter((w) => tb.has(w)).length;
  return shared >= 2 && shared / Math.min(ta.size, tb.size) >= 0.75;
}

export async function existingPositions(): Promise<PosKey[]> {
  return db
    .select({ id: t.positions.id, title: t.positions.title, kind: t.positions.kind, universityId: t.positions.universityId, country: t.positions.country })
    .from(t.positions);
}

/**
 * Where a position may be: an allowed country, or "EU" for programmes run by a
 * consortium across several European countries (Erasmus Mundus).
 */
export const positionCountryOk = (cc: string | null | undefined) => cc === "EU" || countryAllowed(cc);

/** Fill fields the existing duplicate is missing (never overwrite what is there). */
export async function mergeInto(id: number, p: { country?: string | null; deadline?: string | null; notes?: string | null; professorId?: number | null }) {
  const [cur] = await db.select().from(t.positions).where(eq(t.positions.id, id));
  if (!cur) return;
  const set: Partial<typeof t.positions.$inferInsert> = {};
  if (!cur.country && p.country) set.country = p.country;
  if (!cur.deadline && p.deadline) set.deadline = p.deadline;
  if (!cur.notes && p.notes) set.notes = p.notes;
  if (!cur.professorId && p.professorId) set.professorId = p.professorId;
  if (Object.keys(set).length) await db.update(t.positions).set(set).where(eq(t.positions.id, id));
}
