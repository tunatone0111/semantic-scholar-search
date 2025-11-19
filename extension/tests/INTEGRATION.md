# Integration Testing Guide

This document describes manual and automated integration tests for the Semantic Scholar Paper Search extension.

## Manual Testing Checklist

### Setup
1. Load the extension in Chrome (Developer mode → Load unpacked)
2. Verify extension icon appears in toolbar
3. Verify context menu item appears when right-clicking

### Test Case 1: Meta Tag Extraction
**Steps:**
1. Navigate to a page with `citation_title` meta tag (e.g., arXiv paper page)
2. Click extension icon
3. Verify popup shows extracted title
4. Click "Open in Semantic Scholar"
5. Verify new tab opens with correct search query

**Expected:** Title extracted from meta tag, Semantic Scholar search opens

### Test Case 2: Heading Extraction Fallback
**Steps:**
1. Navigate to a page without meta tags but with an `<h1>` containing paper title
2. Click extension icon
3. Verify popup shows heading text as title
4. Click "Open in Semantic Scholar"

**Expected:** Title extracted from heading, search opens

### Test Case 3: Manual Selection Priority
**Steps:**
1. Navigate to any page
2. Highlight paper title text manually
3. Right-click → "Search in Semantic Scholar"
4. Verify notification appears
5. Verify Semantic Scholar tab opens with selected text as query

**Expected:** Selected text used as title, notification shown, search opens

### Test Case 4: Tab Deduplication
**Steps:**
1. Extract a title and open Semantic Scholar (creates Tab A)
2. Extract the same title again
3. Verify Tab A is focused instead of creating Tab B

**Expected:** Existing tab reused, no duplicate created

### Test Case 5: Error Handling
**Steps:**
1. Navigate to a page with no paper title (e.g., Google homepage)
2. Click extension icon
3. Verify error message appears in popup
4. Verify "Open in Semantic Scholar" button is disabled

**Expected:** Clear error message, button disabled

### Test Case 6: Context Menu on Selection
**Steps:**
1. Select paper title text
2. Right-click → "Search in Semantic Scholar"
3. Verify notification appears within 500ms
4. Verify Semantic Scholar opens

**Expected:** Fast feedback, correct navigation

### Test Case 7: Permission Handling
**Steps:**
1. Revoke tabs permission in extension settings
2. Try to open Semantic Scholar
3. Verify error message explains permission issue

**Expected:** Clear permission error message

## Automated Testing (Future)

For automated E2E tests, consider using:
- **Puppeteer**: For Chrome automation
- **Chrome Extension Testing Framework**: For extension-specific testing
- **Playwright**: Alternative to Puppeteer

### Example Puppeteer Test Structure

```javascript
const puppeteer = require('puppeteer');
const path = require('path');

describe('Semantic Scholar Extension', () => {
  let browser;
  let page;

  beforeAll(async () => {
    const extensionPath = path.join(__dirname, '..');
    browser = await puppeteer.launch({
      headless: false,
      args: [
        `--disable-extensions-except=${extensionPath}`,
        `--load-extension=${extensionPath}`
      ]
    });
  });

  it('should extract title from meta tag', async () => {
    // Navigate to test page with meta tag
    // Click extension icon
    // Verify title extraction
    // Verify Semantic Scholar opens
  });
});
```

## Test Pages

Use these pages for testing:
- **arXiv**: https://arxiv.org/abs/2301.00001 (has citation_title meta tag)
- **PubMed**: https://pubmed.ncbi.nlm.nih.gov/ (has various meta tags)
- **Custom test page**: Create HTML file with meta tags for local testing

## Performance Testing

Verify feedback latency:
- Popup should show title within 500ms of click
- Context menu notification should appear within 500ms
- Tab opening should complete within 2 seconds

## Browser Compatibility

Test on:
- Chrome (latest)
- Edge (Chromium-based)
- Brave (Chromium-based)

Note: Extension uses Manifest V3, so older Chromium versions may not support all features.

