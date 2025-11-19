## 1. Chrome extension implementation
- [x] 1.1 Scaffold Manifest V3 extension structure (manifest, popup UI, background, content script) and add build tooling.
- [x] 1.2 Implement title parser that checks scholarly meta tags, page headings, and current text selection with automated unit tests.
- [x] 1.3 Wire browser action and context menu triggers to request parsing from the active tab and handle success/error responses.
- [x] 1.4 Open Semantic Scholar search tabs with encoded titles, deduplicating if a tab with the same query already exists.
- [x] 1.5 Provide user-facing error messaging in the popup when parsing fails or permissions block access.
- [x] 1.6 Add integration or e2e-style tests (e.g., puppeteer/webdriver) for the end-to-end workflow and document manual verification steps.
- [x] 1.7 Update packaging/docs so the extension can be loaded unpacked in Chrome and note any future publish steps.

