# paper-search-extension Specification

## Purpose
TBD - created by archiving change add-paper-search-extension. Update Purpose after archive.
## Requirements
### Requirement: Paper Title Extraction
The Chrome extension SHALL detect a single academic paper title from the active tab by evaluating scholarly meta tags, semantic headings, and highlighted text in that order of precedence.

#### Scenario: Meta tags provide the title
- **WHEN** the active tab contains meta tags such as `citation_title`, `dc.title`, or `og:title`
- **THEN** the extension SHALL parse the tag value, trim whitespace, and treat it as the paper title without requiring user input

#### Scenario: Headings fallback captures the title
- **WHEN** no supported meta tags exist but the DOM includes a visible `<h1>` or `<h2>` element resembling a paper title (longer than three words, not all caps)
- **THEN** the extension SHALL use that heading text as the title

#### Scenario: Highlighted text is used as a manual override
- **WHEN** the user selects text before triggering the extension
- **THEN** the extension SHALL prefer the highlighted text as the title even if metadata or headings are present

#### Scenario: Parsing failure surfaces feedback
- **WHEN** no metadata, suitable headings, or highlighted text are available
- **THEN** the extension SHALL surface an error message instructing the user to highlight the title manually

### Requirement: Semantic Scholar Navigation
The extension SHALL open (or focus) a Semantic Scholar search results tab using the extracted title as the query string and avoid duplicating identical queries.

#### Scenario: Successful navigation opens a new tab
- **WHEN** a title is extracted successfully
- **THEN** the extension SHALL open `https://www.semanticscholar.org/search?q=<encoded title>` in a new tab

#### Scenario: Existing query tab is reused
- **WHEN** a Semantic Scholar tab with the same encoded query already exists
- **THEN** the extension SHALL activate that tab instead of creating a duplicate

#### Scenario: Browser blocks navigation
- **WHEN** Chrome blocks tab creation (e.g., missing permissions or popup blockers)
- **THEN** the extension SHALL display an actionable error explaining how to grant the needed permission

### Requirement: User Triggers and Feedback
The extension SHALL provide both a browser action (toolbar button with popup) and a context menu entry, each showing success or failure feedback within 500ms of execution.

#### Scenario: Browser action flow
- **WHEN** the user clicks the toolbar button
- **THEN** the popup SHALL show the detected title, a “Open in Semantic Scholar” confirmation, and any error messaging if parsing fails

#### Scenario: Context menu flow
- **WHEN** the user right-clicks highlighted text and chooses the extension menu item
- **THEN** the extension SHALL parse the title immediately and notify via Chrome notifications or a toast if navigation succeeds or fails

#### Scenario: Feedback latency guardrail
- **WHEN** either trigger is used
- **THEN** the extension SHALL present success or failure feedback (popup text, toast, or notification) within 500ms of the trigger completing

