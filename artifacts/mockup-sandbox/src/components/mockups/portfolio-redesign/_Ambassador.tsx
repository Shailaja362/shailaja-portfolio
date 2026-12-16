import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useAskAmbassador, type AmbassadorAnswer } from "./_api";
import { ArrowUp, FileText, Linkedin, MessageSquareText, Mic, RotateCcw, Square, Trash2, Volume2, X } from "lucide-react";
import { useAmbassadorVoice } from "./_useVoice";
import { plainAnswer } from "./_voice";
import { AmbassadorVoiceControls } from "./_VoiceControls";

const LINKEDIN = "https://www.linkedin.com/in/shailaja-s-32075026a/";
const MAX = 600;
const SUGGESTED = [
  "Has Shailaja led a team?",
  "Which technologies does Shailaja use?",
  "What projects has Shailaja delivered?",
];

type Turn =
  | { id: number; kind: "q"; text: string }
  | { id: number; kind: "a"; data: AmbassadorAnswer }
  | { id: number; kind: "err"; question: string };

function resolveSource(url: string) {
  if (/^https:\/\//i.test(url)) return url;
  const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + "/";
  return base + url.replace(/^\/+/, "");
}

function safeContact(url: string) {
  return /^https:\/\//i.test(url) ? url : LINKEDIN;
}

export default function AmbassadorChat() {
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [announce, setAnnounce] = useState("");
  const voice = useAmbassadorVoice(setInput);
  const openRef = useRef(true);
  const nextId = useRef(1);
  const openerRef = useRef<HTMLButtonElement>(null);
  const openedByUser = useRef(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const ask = useAskAmbassador();
  const pending = ask.isPending;

  useEffect(() => {
    // The section is rendered after the initial document fragment is resolved.
    if (window.location.hash === "#ask") {
      document.getElementById("ask")?.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, []);

  useEffect(() => {
    if (open && openedByUser.current) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, pending]);

  const close = () => {
    openRef.current = false;
    voice.stopAll();
    setOpen(false);
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  const send = (raw: string, retryOfId?: number) => {
    const q = raw.trim();
    if (!q || q.length > MAX || pending || voice.listening) return;
    voice.stopAll();
    if (retryOfId != null) setTurns((t) => t.filter((x) => x.id !== retryOfId));
    else setTurns((t) => [...t, { id: nextId.current++, kind: "q", text: q }]);
    setInput("");
    setAnnounce("Looking up verified resume facts.");
    ask.mutate(
      { data: { question: q } },
      {
        onSuccess: (data) => {
          const displayed = { ...data, answer: plainAnswer(data.answer, data.sources.length > 0) };
          setTurns((t) => [...t, { id: nextId.current++, kind: "a", data: displayed }]);
          setAnnounce("Reply: " + displayed.answer);
          if (openRef.current && !document.hidden) voice.speak(displayed.answer);
        },
        onError: () => {
          setTurns((t) => [...t, { id: nextId.current++, kind: "err", question: q }]);
          setAnnounce("The service could not answer right now. You can retry.");
        },
      },
    );
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const clear = () => {
    voice.stopAll();
    setTurns([]);
    ask.reset();
    setAnnounce("Conversation cleared.");
    inputRef.current?.focus();
  };

  const tooLong = input.length > MAX;

  return (
    <section id="ask" aria-labelledby="ask-title" className="border-t bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">07 / Ask</p>
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-start">
          <div>
            <h2 id="ask-title" className="text-3xl font-bold tracking-tight md:text-5xl">
              Virtual ambassador
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Ask a question about Shailaja's work. Each reply is drawn only from her curated resume, with the passage it came from shown underneath.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {!open && (
                <button
                  ref={openerRef}
                  type="button"
                  onClick={() => { openedByUser.current = true; openRef.current = true; setOpen(true); }}
                  aria-expanded={open}
                  aria-controls={panelId}
                  data-testid="button-open-ambassador"
                  className="group inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <MessageSquareText className="h-4 w-4" aria-hidden />
                  Start a conversation
                </button>
              )}
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin-ambassador"
                className="inline-flex items-center gap-2 rounded-md border border-primary/25 px-4 py-2.5 font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
                Contact on LinkedIn
              </a>
            </div>
            <p className="mt-6 max-w-md border-l-2 border-accent pl-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-ambassador-disclosure">
              Answers are limited to verified resume facts. Questions are sent to Gemini, so please don't include private information. This website does not store chats; the transcript lives only in this tab. Gemini's own data policies apply.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground">
              Voice is off by default. Browser speech services provide optional audio and dictation; recognition may send audio to your browser provider. Review the transcript before sending. This website does not record or store audio.
            </p>
          </div>

          {open ? (
            <div
              id={panelId}
              role="region"
              aria-label="Recruiter guide conversation"
              onKeyDown={(e) => e.key === "Escape" && close()}
              className="amb-panel flex max-h-[min(40rem,85dvh)] flex-col overflow-hidden rounded-xl border bg-card shadow-[0_24px_50px_-30px_hsl(192_62%_20%/0.55)]"
              data-testid="panel-ambassador"
            >
              <div className="flex items-center gap-3 border-b bg-primary px-4 py-3 text-primary-foreground">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="amb-pulse absolute inset-0 rounded-full bg-accent" />
                  <span className="relative h-2 w-2 rounded-full bg-accent" />
                </span>
                <p className="flex-1 font-mono text-xs uppercase tracking-[0.18em]">Resume-grounded answers</p>
                <button type="button" onClick={clear} disabled={!turns.length || pending} data-testid="button-clear-ambassador"
                  className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs transition-opacity hover:bg-primary-foreground/10 disabled:opacity-40">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden /> Clear
                </button>
                <button type="button" onClick={close} aria-label="Close conversation" data-testid="button-close-ambassador"
                  className="grid min-h-10 min-w-10 place-items-center rounded hover:bg-primary-foreground/10">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <AmbassadorVoiceControls voice={voice} />
              <div ref={logRef} role="log" aria-label="Conversation transcript" className="min-h-16 flex-1 space-y-4 overflow-y-auto p-4" data-testid="log-ambassador">
                {turns.length === 0 && (
                  <div className="amb-in">
                    <p className="text-sm text-muted-foreground">This guide answers in the third person using only verified resume content. Try one of these:</p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {SUGGESTED.map((s, i) => (
                        <li key={s}>
                          <button type="button" onClick={() => send(s)} disabled={pending || voice.listening} data-testid={`button-suggested-${i}`}
                            className="w-full rounded-md border px-3 py-2 text-left text-sm transition-[transform,border-color] hover:translate-x-1 hover:border-accent disabled:opacity-50">
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {turns.map((t) =>
                  t.kind === "q" ? (
                    <div key={t.id} className="amb-in ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground" data-testid={`text-question-${t.id}`}>
                      <span className="sr-only">You asked: </span>{t.text}
                    </div>
                  ) : t.kind === "a" ? (
                    <div key={t.id} className="amb-in max-w-[92%]">
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Guide</p>
                      <div className="whitespace-pre-wrap rounded-lg rounded-bl-sm border bg-background px-3 py-2 text-sm leading-relaxed" data-testid={`text-answer-${t.id}`}>
                        {t.data.answer}
                      </div>
                      {voice.enabled && (
                        <button type="button" onClick={() => voice.speak(t.data.answer)} disabled={voice.listening}
                          className="mt-1 inline-flex min-h-10 items-center gap-1.5 rounded px-2 text-xs text-primary hover:bg-secondary disabled:opacity-40"
                          data-testid={`button-read-answer-${t.id}`}>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden /> Read aloud
                        </button>
                      )}
                      {t.data.sources.length > 0 && (
                        <div className="mt-2 space-y-1.5">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Sources from resume</p>
                          {t.data.sources.map((s) => (
                            <details key={s.id} className="group rounded-md border-l-2 border-accent bg-secondary/60 px-3 py-1.5 text-xs" data-testid={`source-${t.id}-${s.id}`}>
                              <summary className="cursor-pointer select-none font-medium">{s.label}</summary>
                              <blockquote className="mt-1.5 italic text-muted-foreground">{s.excerpt}</blockquote>
                              <a href={resolveSource(s.url)} target="_blank" rel="noopener noreferrer" data-testid={`link-source-${t.id}-${s.id}`}
                                className="mt-1.5 inline-flex items-center gap-1 text-accent underline-offset-2 hover:underline">
                                <FileText className="h-3 w-3" aria-hidden /> Open in resume
                              </a>
                            </details>
                          ))}
                        </div>
                      )}
                      {t.data.showContact && (
                        <a href={safeContact(t.data.contactUrl)} target="_blank" rel="noopener noreferrer" data-testid={`link-contact-${t.id}`}
                          className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-primary/25 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-primary hover:text-primary-foreground">
                          <Linkedin className="h-3.5 w-3.5" aria-hidden /> Ask Shailaja directly on LinkedIn
                        </a>
                      )}
                      {t.data.showContact && <a href="#contact" className="mt-2 block text-xs text-primary underline underline-offset-2">Go to contact section</a>}
                    </div>
                  ) : (
                    <div key={t.id} role="status" className="amb-in flex flex-wrap items-center gap-2 rounded-md border border-dashed border-destructive/50 px-3 py-2 text-xs text-destructive" data-testid={`status-error-${t.id}`}>
                      <span className="flex-1">Service unavailable. This is not an answer; the question was not resolved.</span>
                      <button type="button" onClick={() => send(t.question, t.id)} disabled={pending} data-testid={`button-retry-${t.id}`}
                        className="inline-flex items-center gap-1 rounded border border-destructive/40 px-2 py-0.5 font-medium hover:bg-destructive hover:text-destructive-foreground disabled:opacity-50">
                        <RotateCcw className="h-3 w-3" aria-hidden /> Retry
                      </button>
                    </div>
                  ),
                )}

                {pending && (
                  <div className="flex max-w-[60%] flex-col gap-1.5" aria-hidden data-testid="status-loading">
                    <span className="amb-skel h-3 w-full rounded bg-muted" />
                    <span className="amb-skel h-3 w-2/3 rounded bg-muted" />
                  </div>
                )}
              </div>

              <form onSubmit={onSubmit} className="border-t p-3">
                <label htmlFor={`${panelId}-q`} className="sr-only">Your question about Shailaja</label>
                <div className="flex items-end gap-2 rounded-lg border bg-background px-2 py-1.5 transition-colors focus-within:border-accent">
                  <textarea
                    id={`${panelId}-q`}
                    ref={inputRef}
                    rows={1}
                    value={input}
                    onChange={(e) => { voice.stopListening(); setInput(e.target.value); }}
                    maxLength={MAX}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
                    }}
                    placeholder="Ask about her experience..."
                    aria-describedby={`${panelId}-count`}
                    aria-invalid={tooLong}
                    className="max-h-28 min-h-[2.25rem] min-w-0 flex-1 resize-none bg-transparent px-1 py-1.5 text-base outline-none placeholder:text-muted-foreground focus-visible:outline-none sm:text-sm"
                    data-testid="input-ambassador-question"
                  />
                  {voice.canListen && (
                    <button type="button" disabled={pending} aria-pressed={voice.listening}
                      aria-label={voice.listening ? "Stop listening" : "Ask by voice"}
                      onClick={() => voice.listening ? voice.stopListening() : voice.startListening(input)}
                      data-testid="button-microphone"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-md border text-primary hover:bg-secondary disabled:opacity-40">
                      {voice.listening ? <Square className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
                    </button>
                  )}
                  <button type="submit" disabled={pending || voice.listening || !input.trim() || tooLong} aria-label="Send question" data-testid="button-send-ambassador"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40">
                    <ArrowUp className="h-4 w-4" aria-hidden />
                  </button>
                </div>
                <p id={`${panelId}-count`} className={`mt-1 text-right font-mono text-[10px] ${tooLong ? "text-destructive" : "text-muted-foreground"}`}>
                  {input.length}/{MAX}
                </p>
              </form>
              {voice.canListen && <p className="shrink-0 px-3 pb-3 text-xs text-muted-foreground">Tap the mic, then review or edit the transcript above and press Send. {voice.listening && "Tap the mic again to stop."}</p>}
            </div>
          ) : (
            <div className="hidden rounded-xl border border-dashed bg-card/60 p-6 md:block" aria-hidden>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Try asking</p>
              <ul className="mt-3 space-y-2 text-sm">
                {SUGGESTED.map((s) => <li key={s} className="border-l-2 border-primary/20 pl-3">{s}</li>)}
              </ul>
            </div>
          )}
        </div>
        <p className="sr-only" aria-live="polite" role="status">{announce}</p>
      </div>
    </section>
  );
}
