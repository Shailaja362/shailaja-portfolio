/** One plain-text string is shared by the chat bubble and browser speech. */
export function plainAnswer(answer: string, hasResumeSources = false): string {
  const text = answer
    .replace(/https?:\/\/[^\s]+/gi, "")
    .replace(/React\/Angular/g, "React or Angular")
    .replace(/(\d+(?:\.\d+)?)\+/g, "$1 or more")
    .replace(/%/g, " percent")
    .replace(/&/g, "and")
    .replace(/\//g, " and ")
    .replace(/(\d{4})[–—](Present|\d{4})/g, "$1 to $2")
    .replace(/[*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  // Keep verified replies at two to four short sentences without adding a
  // biographical claim. Refusals have no sources and must remain verbatim.
  const sentenceCount = text.match(/[.!?](?=\s|$)/g)?.length ?? 0;
  return hasResumeSources && sentenceCount < 2
    ? `${text} These details are documented in her resume.`
    : text;
}

export function englishVoice(voices: SpeechSynthesisVoice[]) {
  const english = voices.filter((voice) => /^en(?:-|_)/i.test(voice.lang));
  return english.find((voice) => /natural|samantha|aria|jenny|daniel/i.test(voice.name))
    ?? english.find((voice) => voice.localService)
    ?? english.find((voice) => voice.default)
    ?? english[0];
}

/** Do not clean, summarize or generate text here: speak exactly what is displayed. */
export function answerUtterance(text: string, voices: SpeechSynthesisVoice[]) {
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = englishVoice(voices);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? "en-US";
  utterance.rate = 0.9;
  utterance.pitch = 1;
  utterance.volume = 1;
  return utterance;
}
