# Semantic Scholar Paper Search Extension

A Chrome extension that extracts academic paper titles from web pages and opens Semantic Scholar search results in a new tab.

## Features

- **Automatic Title Detection**: Extracts paper titles from:
  - Scholarly meta tags (`citation_title`, `dc.title`, `og:title`)
  - Page headings (`h1`, `h2`)
  - Manually highlighted text (highest priority)

- **Smart Tab Management**: Avoids duplicate tabs by reusing existing Semantic Scholar search tabs

- **Multiple Triggers**:
  - Browser action (toolbar button) with popup UI
  - Context menu (right-click on selected text or page)

- **Fast Feedback**: Shows success/error messages within 500ms

## Installation

### Load Unpacked Extension

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right)
4. Click "Load unpacked"
5. Select the `extension` directory
6. The extension icon should appear in your toolbar

### Permissions

The extension requires the following permissions:
- **activeTab**: To access the current tab's content for title extraction
- **contextMenus**: To add a right-click menu option
- **tabs**: To manage and open Semantic Scholar tabs
- **notifications**: To show feedback when using context menu

These permissions are necessary for the extension to function and are explained in the popup when you first use it.

## Usage

### Method 1: Browser Action (Toolbar Button)

1. Navigate to a page with an academic paper
2. Click the extension icon in your toolbar
3. The popup will show the detected title
4. Click "Open in Semantic Scholar" to search

### Method 2: Context Menu

1. Navigate to a page with an academic paper
2. Optionally highlight the paper title
3. Right-click and select "Search in Semantic Scholar"
4. A notification will confirm success or show an error

### Manual Title Selection

If automatic detection fails:
1. Highlight the paper title manually
2. Right-click and select "Search in Semantic Scholar"
   OR
3. Click the extension icon (highlighted text takes priority)

## Development

### Project Structure

```
extension/
├── manifest.json              # Extension manifest (Manifest V3)
├── background/
│   └── service-worker.js      # Background service worker
├── content/
│   └── title-parser.js        # Content script for title extraction
├── popup/
│   ├── popup.html             # Popup UI
│   ├── popup.css              # Popup styles
│   └── popup.js               # Popup logic
├── icons/                     # Extension icons (16x16, 48x48, 128x128)
├── tests/
│   └── title-parser.test.js   # Unit tests
└── README.md                  # This file
```

### Running Tests

```bash
cd extension
npm test
```

### Creating Icons

The extension requires icon files:
- `icons/icon16.png` (16x16 pixels)
- `icons/icon48.png` (48x48 pixels)
- `icons/icon128.png` (128x128 pixels)

You can create these using:
- Online tools: https://www.favicon-generator.org/
- Image editors (GIMP, Photoshop, etc.)
- The `scripts/generate-icons.js` script (requires additional setup)

For now, placeholder icons can be created manually or the extension will work without them (just won't show an icon).

## Troubleshooting

### "No paper title found"

- Try highlighting the title manually before clicking the extension
- Some pages may not have proper meta tags or headings
- Use the context menu on highlighted text for best results

### "Permission denied"

- Go to `chrome://extensions/`
- Find this extension
- Click "Details"
- Ensure all permissions are granted

### Extension not working

1. Check the browser console for errors (`chrome://extensions/` → "Errors" button)
2. Reload the extension
3. Refresh the page you're trying to extract from
4. Ensure you're on a valid web page (not `chrome://` pages)

## Future Enhancements

- Chrome Web Store publication
- Support for additional meta tag formats
- Caching of parsed titles per domain
- Localization support
- Integration with other academic databases

## License

MIT

