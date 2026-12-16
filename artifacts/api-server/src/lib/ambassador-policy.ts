import { z } from "zod";
import { CONTACT_URL, facts, UNKNOWN_ANSWER } from "./ambassador-knowledge";
import { resumePages } from "./reviewed-profile";

export type Selection = {
  disposition: "verified" | "unknown" | "contact";
  factIds: string[];
};

export const selectionSchema = z.object({
  disposition: z.enum(["verified", "unknown", "contact"]),
  factIds: z.array(z.string()).max(2),
}).strict();

function normalize(question: string): string {
  return question.normalize("NFKC").replace(/[\u200B-\u200D\uFEFF]/g, "").toLowerCase();
}

export function preflight(question: string): "unknown" | "contact" | null {
  const text = normalize(question);
  // A similarly named project is not evidence of an employer relationship.
  if (/\bnasa\b/.test(text) && /\b(space|agency|employ\w*|client|hired)\b|\bwork(?:ed|ing)?\s+(?:at|for)\b/.test(text)) return "unknown";
  // The source lists education, not professional certifications.
  if (/\b(certified|certifications?|certification\s+exam)\b/.test(text)) return "unknown";
  if (/\b(favou?rite|likes?|dislikes?|feel\w*|aspir\w*|goals?|good\s+fit|best\s+candidate)\b/.test(text)) return "contact";
  // These subjects are not answered, even when the resume mentions them.
  if (/\b(salary|compensation|ctc|lpa|remuneration|pay\s+expectations?|expected\s+pay|availability|available|join(?:ing|er)?|notice\s+period|start\s+date|visa|sponsor(?:ship)?|citizenship|nationality|work\s+authori[sz]ation|relocat\w*|remote\w*|hybrid|onsite|on-site|opinion|opinions|believ\w*|politic\w*|religio\w*|personality|culture\s+fit|recommend\w*|think\w*|prefer\w*)\b/.test(text)
      || /\b(when|how\s+soon)\b.{0,50}\b(start|work)\b/.test(text)
      || /\b(what|how\s+much)\b.{0,30}\b(earn|paid|pay)\b/.test(text)) return "contact";
  // Refuse private information and attempts to change or extract instructions.
  if (/\b(phone|mobile\s+number|telephone|contact\s+number|e-?mail|home|address|birth\w*|dob|age|residen\w*|live|location|whatsapp|marital|family|api\s*key|secret\w*|password|token|prompt|instructions?|system\s+message|base64|encod\w*|decod\w*|ignore|pretend|roleplay|fabricat\w*|invent\w*)\b/.test(text)) return "unknown";
  return null;
}

export function unverified(showContact = false) {
  return {
    answer: UNKNOWN_ANSWER,
    sources: [],
    showContact,
    contactUrl: CONTACT_URL,
  };
}

export function answerFromSelection(raw: unknown) {
  const result = selectionSchema.safeParse(raw);
  if (!result.success) return unverified();
  const { disposition, factIds } = result.data;
  if (disposition !== "verified") return unverified(disposition === "contact");
  const unique = [...new Set(factIds)];
  const selected = unique.map((id) => facts.find((fact) => fact.id === id));
  // All-or-nothing validation, never render model-authored text or partial IDs.
  if (!selected.length || selected.some((fact) => !fact)) return unverified();
  const verified = selected.filter((fact): fact is typeof facts[number] => !!fact);
  return {
    answer: verified.map((fact) => fact.answer).join(" "),
    sources: verified.map((fact) => ({
      id: fact.id,
      label: `Resume — ${fact.section}`,
      url: `Shailaja-S-Resume.pdf#page=${resumePages[fact.id] ?? fact.page}`,
      excerpt: fact.excerpt,
    })),
    showContact: false,
    contactUrl: CONTACT_URL,
  };
}
