# Shailaja S — Backend Engineering Portfolio

A source-grounded, privacy-safe, one-page visual resume targeting Software Engineer - Backend opportunities, based on documented full stack experience.

## Run & Operate

- `pnpm --filter @workspace/shailaja-portfolio run dev` — run the portfolio through its managed workflow
- `python scripts/generate-public-resume.py` — regenerate the privacy-safe public resume PDF
- `python scripts/verify-portfolio-content.py` — check shared skills, projects, ordering, privacy and PDF margins
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

- The portfolio uses a stateless server-side Gemini endpoint for the virtual ambassador; no database, authentication, or contact form is needed.
- Public resume downloads are generated from an allowlist of approved facts, never copied from the original PDF.
- Uploaded source documents are excluded from publishing and denied by all development preview servers, including the component sandbox.

## Product

The portfolio targets the single role Software Engineer - Backend from the owner's supplied job description. Historical employment titles remain unchanged. It presents evidence-backed strengths, relevance-ranked projects, experience and education, a public resume download, and approved LinkedIn/GitHub profile links.

## User preferences

- Deliver a live, publishable browser website as the primary output, never a PDF, Word document, or printable-resume replacement. The privacy-safe resume PDF is only the website's optional download.
- Use only the uploaded resume and its approved LinkedIn/GitHub links as factual sources. Never invent employers, titles, dates, metrics, skills, or projects; omit missing information and disclose omissions.
- Never include phone number, home address, date of birth, or email address in the site, code, public assets, or resume download. Use LinkedIn for contact.
- Preserve employment dates as provided without guessing how overlapping roles relate. Mark learning topics as learning or omit them.
- The virtual ambassador must answer only from the resume and approved links, with source traceability and short third-person answers. Missing facts get exactly “I don’t have verified information about that.”
- Never answer salary expectations, availability, visa status, or opinions, even if the resume mentions them; use the exact fallback and a separate LinkedIn contact link.
- Visual redesigns must preserve existing content, facts, destinations, ambassador rules, voice behavior and privacy exclusions. The selected direction is bold and creative with light/dark themes.

## Virtual ambassador

- `GEMINI_API_KEY` is a server-only secret; never expose it with a frontend environment prefix or in logs.
- Gemini selects IDs from a reviewed privacy-safe fact catalog. The server returns only fixed approved text and citations, never model-authored prose.
- The original unredacted PDF is not sent to Gemini. Questions are processed individually; the app does not store chats.
- The endpoint limits input length, request frequency, and concurrent model calls. Operational failures are shown separately from unverified-information replies.
- `pnpm --filter @workspace/api-server run test:ambassador` checks privacy rules, fallback wording, fixed factual output and citation behavior.
- Optional browser voice starts off. Speech uses the exact plain-text answer shown in the bubble, never a separate model response. Source excerpts and links are not spoken.
- Browser dictation places text in the editable input for review and manual sending. Unsupported browsers keep text chat; no audio is recorded or stored by the app. Browser speech services may process audio.

## Gotchas

- Update reviewed skills, summary and project content in `content/portfolio.json`, then run `python scripts/generate-public-resume.py`. This regenerates the public PDF and the ambassador's reviewed profile and source-page map. The website consumes the same content directly.
- Run the content verifier and ambassador tests after content updates; do not hand-edit generated profile text or substitute job requirements for documented personal qualifications.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
