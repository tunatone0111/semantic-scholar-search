## Context
- Goal is a lightweight Chrome extension that accelerates jumping from any academic paper page to the corresponding Semantic Scholar search results.
- Users browse various publisher sites with inconsistent DOM structures, so extraction must rely on multiple signals and degrade gracefully.
- The extension must respect Chrome MV3 constraints (service worker background, permission prompts) and avoid running heavy scripts until activated.

## Goals / Non-Goals
- Goals: Detect a credible paper title, offer explicit user-triggered navigation to Semantic Scholar, and expose minimal UX feedback.
- Non-Goals: Automatic background crawling, scraping full paper metadata, or publishing to the Chrome Web Store in this iteration.

## Decisions
- Decision: Use a content script that runs on-demand when the user clicks the action, so pages without papers incur no parsing cost.
- Decision: Implement a parser pipeline that first checks scholarly meta tags (`citation_title`, `dc.title`, `og:title`), then visible `<h1>/<h2>` headings, and finally highlighted text.
- Decision: Browser action opens a popup showing the extracted title and navigation status; a context menu entry mirrors the same behavior without popping UI.
- Alternatives considered: Always-on parsing rejected due to performance/privacy; server-side query service rejected to keep data local and avoid backend dependencies.

## Risks / Trade-offs
- Some publisher pages might obfuscate titles; mitigation is to allow manual highlight + context menu flow.
- Semantic Scholar availability or rate limiting could fail; mitigation is to simply open the search URL and rely on browser errors.
- Permission prompts (activeTab, contextMenus) might confuse users; documentation must explain necessity in README.

## Migration Plan
1. Ship extension as unpacked for internal validation.
2. Collect feedback on parsing accuracy and adjust heuristics.
3. Only pursue store publication after stabilizing requirements (future proposal).

## Open Questions
- Should we cache previously parsed titles per domain to improve speed? (Out of scope for now.)
- Do we need localization for the popup text? (Assume English-only initially.)

