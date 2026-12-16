import { Mic, Square, Volume2, VolumeX } from "lucide-react";
import type { useAmbassadorVoice } from "@/hooks/use-ambassador-voice";

type Voice = ReturnType<typeof useAmbassadorVoice>;

export function AmbassadorVoiceControls({ voice }: { voice: Voice }) {
  return (
    <div className="border-b px-3 py-3" data-testid="ambassador-voice-controls">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={voice.toggle} disabled={!voice.canSpeak}
          aria-pressed={voice.enabled} data-testid="button-toggle-voice"
          className="inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium hover:bg-secondary disabled:opacity-50">
          {voice.enabled ? <Volume2 className="h-4 w-4" aria-hidden /> : <VolumeX className="h-4 w-4" aria-hidden />}
          Voice {voice.enabled ? "on" : "off"}
        </button>
        <button type="button" onClick={voice.stopSpeaking} disabled={!voice.speaking}
          data-testid="button-stop-speaking"
          className="inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-secondary disabled:opacity-40">
          <Square className="h-3.5 w-3.5" aria-hidden /> Stop speaking
        </button>
        <span role="status" aria-live="polite" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary" data-testid="voice-status">
          {voice.listening ? <><Mic className="h-3.5 w-3.5 animate-pulse motion-reduce:animate-none" aria-hidden />Listening…</>
            : voice.speaking ? <><Volume2 className="h-3.5 w-3.5 animate-pulse motion-reduce:animate-none" aria-hidden />Speaking…</>
            : voice.enabled ? "Ready to read new replies" : "Text mode"}
        </span>
      </div>
      {!voice.canSpeak && <p className="mt-2 text-xs text-muted-foreground">Speech playback is not supported in this browser. Text chat still works.</p>}
      {voice.error && <p role="status" className="mt-2 text-sm text-destructive" data-testid="voice-error">{voice.error}</p>}
    </div>
  );
}
