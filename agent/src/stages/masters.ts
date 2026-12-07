import { z } from "zod";
import { cfg } from "../config.ts";
import { db, t } from "../db.ts";
import { ask, UsageLimitError } from "../llm.ts";
import { bump, log } from "../log.ts";
import { upsertUniversity } from "../professors.ts";
import { existingPositions, mergeInto, positionCountryOk, samePosition } from "../positions.ts";
import { applicantProfile, targets } from "../skills.ts";

const MastersOut = z.object({
  items: z.array(
    z.object({
      title: z.string().describe("Scholarship or programme name"),
      kind: z.enum(["scholarship", "masters"]).describe("scholarship = funding you apply for; masters = a programme that itself is fully funded"),
      provider: z.string().describe("Funder or university"),
      country: z.string().describe("ISO code of the study country; \"EU\" for an Erasmus Mundus or other multi-country European programme"),
      coverage: z.string().describe("Exactly what is paid: tuition, monthly stipend amount, health insurance, travel"),
      fullyFunded: z.boolean().describe("true only if BOTH full tuition AND a living stipend are covered"),
      openToBangladesh: z.boolean().describe("true only if Bangladeshi citizens are eligible"),
      fieldFits: z.boolean().describe("true if CS / AI / data science / cybersecurity masters are covered"),
      deadline: z.string().nullable().describe("Next deadline YYYY-MM-DD, or null if not announced"),
      url: z.string().describe("Official page"),
      requirements: z.string().describe("Documents and conditions (e.g. IELTS 6.5, 2 references, motivation letter)"),
    }),
  ),
});

const SEARCHES = [
  "Major fully funded government and international scholarships for a masters in computer science / AI / cybersecurity open to Bangladeshi citizens (e.g. Erasmus Mundus joint masters, DAAD EPOS, Chevening, Commonwealth, MEXT, Swedish Institute SISGP, Australia Awards, Fulbright Foreign Student, Global Korea Scholarship, Holland Scholarship)",
  "University-funded full scholarships (tuition + living stipend) for international masters students in computer science, data science, AI or cybersecurity at well-funded universities",
  "Fully funded research masters (MPhil / MRes / MSc by research / research training programme) in machine learning or cybersecurity where tuition and a stipend are covered",
  "Funded masters positions with a stipend in machine learning / security (e.g. Nordic and Dutch funded programmes, EU-funded master tracks, Swiss excellence masters scholarships)",
];

/**
 * Funded-masters track: scholarships and fully funded programmes. Never
 * emailed; saved as positions marked needs_manual with the deadline.
 */
export async function scoutFundedMasters() {
  const tg = targets();
  const profile = applicantProfile();
  const today = new Date().toISOString().slice(0, 10);
  await Promise.all(
    SEARCHES.slice(0, cfg.mastersSessions).map(async (focus) => {
      try {
        const out = await ask({
          tier: "bulk",
          system:
            "You find FULLY funded masters options (full tuition AND a living stipend) for one applicant. Verify each on its official page. Drop anything partial (tuition-only, fee discounts, loans) or not open to Bangladeshi citizens.",
          prompt: `Applicant:\n${profile}\n\nFocus: ${focus}\nStudy countries (ISO), only these: ${tg.allowCountries.join(", ")} (or EU for a multi-country Erasmus Mundus programme).\nList each programme or scholarship once, even if several pages describe it.\nToday is ${today}.\n\nReturn up to 12 options whose next deadline is in the future or not yet announced.`,
          schema: MastersOut,
          tools: ["WebSearch", "WebFetch"],
          maxTurns: 30,
        });
        let added = 0,
          outside = 0,
          dupes = 0;
        const known = await existingPositions();
        for (const m of out.items) {
          if (!m.fullyFunded || !m.openToBangladesh || !m.fieldFits || !/^https?:\/\//.test(m.url)) continue;
          if (m.deadline && /^\d{4}-\d{2}-\d{2}$/.test(m.deadline) && m.deadline < today) continue;
          if (!positionCountryOk(m.country)) {
            outside++;
            continue;
          }
          const universityId = m.kind === "masters" && m.country !== "EU" ? await upsertUniversity(m.provider, m.country) : null;
          const deadline = m.deadline && /^\d{4}-\d{2}-\d{2}$/.test(m.deadline) ? m.deadline : null;
          const dup = known.find((k) => samePosition(k, { title: m.title, kind: m.kind, universityId, country: m.country }));
          if (dup?.id) {
            await mergeInto(dup.id, { country: m.country, deadline, notes: `Requirements: ${m.requirements}` });
            dupes++;
            continue;
          }
          const row = await db
            .insert(t.positions)
            .values({
              title: m.title,
              kind: m.kind,
              universityId,
              country: m.country,
              funding: m.coverage,
              deadline,
              url: m.url,
              source: `masters: ${m.provider}`,
              // Formal applications only: no outreach email for the masters track.
              status: "needs_manual",
              notes: `Requirements: ${m.requirements}`,
            })
            .onConflictDoNothing()
            .returning({ id: t.positions.id });
          if (row.length) {
            added++;
            known.push({ id: row[0].id, title: m.title, kind: m.kind, universityId, country: m.country });
          }
        }
        bump("masters_found", added);
        await log("scout", `Funded masters: ${out.items.length} checked, ${added} new fully funded options${dupes ? `, ${dupes} duplicates merged` : ""}${outside ? `, ${outside} outside the country list` : ""}`);
      } catch (e) {
        if (e instanceof UsageLimitError) throw e;
        await log("scout", `Funded masters search failed: ${(e as Error).message}`, { level: "warn" });
      }
    }),
  );
}
