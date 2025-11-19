# Change: Chrome extension for Semantic Scholar jump

## Why
Paper discovery currently requires copying titles manually from academic sites before searching Semantic Scholar. Automating the handoff saves time and avoids typos when investigating papers in the browser.

## What Changes
- Deliver a Manifest V3 Chrome extension that detects an academic paper title on the active tab and opens a new Semantic Scholar search tab for that title.
- Implement resilient title extraction leveraging scholarly meta tags, page headings, and highlighted text as a fallback when metadata is missing.
- Provide a browser action (toolbar button) and context menu entry that trigger parsing, surface lightweight error messaging, and respect user-controlled activation.

## Impact
- Affected specs: `paper-search-extension`
- Affected code: Extension manifest, background/service worker logic, content script parser, popup UI, integration tests for navigation flow

