import { test } from "node:test";
import assert from "node:assert/strict";
import { answerUtterance, englishVoice, plainAnswer } from "./ambassador-voice";

class FakeUtterance {
  voice: SpeechSynthesisVoice | null = null;
  lang = "";
  rate = 1;
  pitch = 1;
  volume = 1;
  constructor(public text: string) {}
}
Object.defineProperty(globalThis, "SpeechSynthesisUtterance", { value: FakeUtterance, configurable: true });
const voice = (name: string, lang: string, localService = false, isDefault = false) =>
  ({ name, lang, localService, default: isDefault, voiceURI: name }) satisfies SpeechSynthesisVoice;

test("speech receives exactly the displayed text, including the exact refusal", () => {
  for (const displayed of [
    "I don’t have verified information about that.",
    plainAnswer("Shailaja led a 5-member team.", true),
    plainAnswer("Shailaja delivered 8+ systems with about 60% less manual processing.", true),
  ]) {
    assert.equal(answerUtterance(displayed, []).text, displayed);
  }
  assert.equal(plainAnswer("I don’t have verified information about that."), "I don’t have verified information about that.");
});

test("display formatting expands symbols once, before both text and speech", () => {
  const displayed = plainAnswer("Shailaja uses React/Angular & CI/CD, with 4.5+ years.", true);
  assert.equal(displayed, "Shailaja uses React or Angular and CI and CD, with 4.5 or more years. These details are documented in her resume.");
  assert.equal(answerUtterance(displayed, []).text, displayed);
  assert.doesNotMatch(plainAnswer("**Shailaja** https://example.test/path"), /https:|[*#`]/);
});

test("chooses a natural English voice, with a slower neutral delivery", () => {
  const spanish = voice("Natural voice", "es-ES", false, true);
  const english = voice("Samantha", "en-US");
  const utterance = answerUtterance("Shailaja led a team.", [spanish, english]);
  assert.equal(utterance.voice, english);
  assert.equal(utterance.lang, "en-US");
  assert.equal(utterance.rate, 0.9);
  assert.equal(utterance.pitch, 1);
  assert.equal(englishVoice([spanish]), undefined);
  assert.equal(answerUtterance("Text", []).lang, "en-US");
});
