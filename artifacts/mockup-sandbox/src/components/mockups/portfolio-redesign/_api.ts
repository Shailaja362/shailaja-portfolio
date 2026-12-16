export type AmbassadorAnswer = {
  answer: string;
  sources: { id: string; label: string; url: string; excerpt: string }[];
  showContact: boolean;
  contactUrl: string;
};

// Extraction-only boundary: no live recruiter questions or paid model calls.
export function useAskAmbassador() {
  return {
    isPending: false,
    reset() {},
    mutate(_request: unknown, callbacks: { onSuccess(data: AmbassadorAnswer): void; onError(): void }) {
      callbacks.onSuccess({
        answer: "I don’t have verified information about that.",
        sources: [],
        showContact: false,
        contactUrl: "https://www.linkedin.com/in/shailaja-s-32075026a/",
      });
    },
  };
}
