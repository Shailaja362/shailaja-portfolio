import { createHash } from "node:crypto";
import { Router, type IRouter } from "express";
import { AskAmbassadorBody, AskAmbassadorResponse } from "@workspace/api-zod";
import { answerFromSelection, preflight, unverified } from "../lib/ambassador-policy";
import { selectFacts } from "../lib/ambassador-gemini";

const router: IRouter = Router();
const visits = new Map<string, { count: number; until: number }>();
let activeRequests = 0;
let windowEnds = 0;
let globalCount = 0;

router.post("/ambassador", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const parsed = AskAmbassadorBody.safeParse(req.body);
  if (!parsed.success || !parsed.data.question.trim() || Object.keys(req.body).some((key) => key !== "question")) {
    res.status(400).json({ error: "Enter a question between 1 and 600 characters." });
    return;
  }

  const now = Date.now();
  for (const [key, value] of visits) if (value.until < now) visits.delete(key);
  // Hash the connection identifier; do not retain questions or conversation logs.
  const key = createHash("sha256").update(req.ip ?? req.socket.remoteAddress ?? "unknown").digest("hex");
  const visit = visits.get(key) ?? { count: 0, until: now + 60_000 };
  visit.count += 1;
  visits.set(key, visit);
  if (now >= windowEnds) { windowEnds = now + 60_000; globalCount = 0; }
  globalCount += 1;
  if (visit.count > 20 || globalCount > 60 || visits.size > 5000 || activeRequests >= 3) {
    res.setHeader("Retry-After", "60");
    res.status(429).json({ error: "Chat is busy. Please try again in a minute." });
    return;
  }

  const question = parsed.data.question.trim();
  const blocked = preflight(question);
  if (blocked) {
    res.json(AskAmbassadorResponse.parse(unverified(blocked === "contact")));
    return;
  }

  activeRequests += 1;
  try {
    const selection = await selectFacts(question);
    res.json(AskAmbassadorResponse.parse(answerFromSelection(selection)));
  } catch {
    // Never log questions, SDK errors, request headers or provider responses:
    // errors can embed a credential or repeat recruiter input.
    req.log.warn("Ambassador provider unavailable");
    res.status(503).json({ error: "The ambassador is temporarily unavailable. Please retry or contact Shailaja on LinkedIn." });
  } finally {
    activeRequests -= 1;
  }
});

export default router;
