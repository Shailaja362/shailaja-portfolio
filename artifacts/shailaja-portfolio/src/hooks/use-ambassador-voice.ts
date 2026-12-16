import { useCallback, useEffect, useRef, useState } from "react";
import { answerUtterance } from "@/lib/ambassador-voice";

// Speech recognition is not included in all browsers' DOM typings.
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type RecognitionConstructor = new () => Recognition;
type SpeechWindow = Window & {
  SpeechRecognition?: RecognitionConstructor;
  webkitSpeechRecognition?: RecognitionConstructor;
};

export function useAmbassadorVoice(onTranscript: (text: string) => void) {
  const [enabled, setEnabled] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const enabledRef = useRef(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const recognitionRef = useRef<Recognition | null>(null);
  const transcriptRef = useRef(onTranscript);
  transcriptRef.current = onTranscript;

  const stopSpeaking = useCallback(() => {
    utteranceRef.current = null;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const stopListening = useCallback(() => {
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (recognition) {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try { recognition.abort(); } catch { /* The browser may already have ended the session. */ }
    }
    setListening(false);
  }, []);

  const stopAll = useCallback(() => {
    stopListening();
    stopSpeaking();
  }, [stopListening, stopSpeaking]);

  useEffect(() => {
    setCanSpeak("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    const browser = window as SpeechWindow;
    setCanListen(!!(browser.SpeechRecognition ?? browser.webkitSpeechRecognition));
    const onVisibility = () => {
      if (document.hidden) stopAll();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      enabledRef.current = false;
      document.removeEventListener("visibilitychange", onVisibility);
      stopAll();
    };
  }, [stopAll]);

  const speak = useCallback((displayedAnswer: string) => {
    if (!enabledRef.current || !("speechSynthesis" in window)) return;
    stopSpeaking();
    stopListening();
    setError("");
    try {
      const utterance = answerUtterance(displayedAnswer, window.speechSynthesis.getVoices());
      utteranceRef.current = utterance;
      const finish = () => {
        if (utteranceRef.current === utterance) {
          utteranceRef.current = null;
          setSpeaking(false);
        }
      };
      utterance.onend = finish;
      utterance.onerror = (event) => {
        if (utteranceRef.current !== utterance) return;
        finish();
        if (event.error !== "canceled" && event.error !== "interrupted") {
          setError("Audio could not play. Try Read aloud, or continue with text.");
        }
      };
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      stopSpeaking();
      setError("Audio could not play. Try Read aloud, or continue with text.");
    }
  }, [stopListening, stopSpeaking]);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    setError("");
    if (!next) stopAll();
  }, [stopAll]);

  const startListening = useCallback((draft: string) => {
    const browser = window as SpeechWindow;
    const Constructor = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!Constructor) return;
    stopAll();
    setError("");
    try {
      const recognition = new Constructor();
      recognition.lang = "en-US";
      recognition.continuous = false;
      recognition.interimResults = true;
      recognitionRef.current = recognition;
      recognition.onresult = (event) => {
        if (recognitionRef.current !== recognition) return;
        const spoken = Array.from(event.results, (result) => result[0]?.transcript ?? "").join(" ");
        transcriptRef.current([draft.trim(), spoken.trim()].filter(Boolean).join(" "));
      };
      recognition.onerror = (event) => {
        if (recognitionRef.current !== recognition) return;
        const message = event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "Microphone access was denied. Allow it in browser settings, or type your question."
          : event.error === "no-speech"
            ? "No speech was detected. Try again, or type your question."
            : "Voice input is unavailable right now. You can still type your question.";
        setError(message);
        stopListening();
      };
      recognition.onend = () => {
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
          setListening(false);
        }
      };
      setListening(true);
      recognition.start();
    } catch {
      stopListening();
      setError("Microphone could not start. You can still type your question.");
    }
  }, [stopAll, stopListening]);

  return { enabled, canSpeak, canListen, speaking, listening, error, toggle, speak, stopSpeaking, stopListening, startListening, stopAll };
}
