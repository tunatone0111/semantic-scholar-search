// Content script for extracting paper titles from the page

/**
 * Extracts paper title using multiple strategies:
 * 1. Highlighted/selected text (highest priority)
 * 2. Scholarly meta tags (citation_title, dc.title, og:title)
 * 3. Visible headings (h1, h2) that look like titles
 */
function extractTitle() {
  // Strategy 1: Check for highlighted text first (manual override)
  const selection = window.getSelection();
  if (selection && selection.toString().trim()) {
    const selectedText = selection.toString().trim();
    // Only use if it's substantial (more than 3 words)
    if (selectedText.split(/\s+/).length > 3) {
      return selectedText;
    }
  }

  // Strategy 2: Check scholarly meta tags
  const metaTags = [
    'citation_title',
    'dc.title',
    'og:title',
    'citation_title',
    'DC.Title'
  ];

  for (const tag of metaTags) {
    // Try property attribute
    let meta = document.querySelector(`meta[property="${tag}"]`);
    if (!meta) {
      // Try name attribute
      meta = document.querySelector(`meta[name="${tag}"]`);
    }
    if (meta && meta.content) {
      const title = meta.content.trim();
      if (title.length > 0) {
        return title;
      }
    }
  }

  // Strategy 3: Check visible headings
  const headings = document.querySelectorAll('h1, h2');
  for (const heading of headings) {
    // Check if heading is visible
    const style = window.getComputedStyle(heading);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      continue;
    }

    const text = heading.textContent.trim();
    const words = text.split(/\s+/);
    
    // Heuristics: title should be longer than 3 words and not all caps
    if (words.length > 3 && text !== text.toUpperCase()) {
      return text;
    }
  }

  return null;
}

/**
 * Checks if text looks like a paper title
 * @param {string} text - Text to validate
 * @returns {boolean}
 */
function isValidTitle(text) {
  if (!text || text.trim().length === 0) {
    return false;
  }
  const words = text.trim().split(/\s+/);
  return words.length > 3;
}

// Listen for messages from popup or background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractTitle') {
    try {
      const title = extractTitle();
      
      if (title && isValidTitle(title)) {
        sendResponse({ success: true, title: title });
      } else {
        sendResponse({ 
          success: false, 
          error: 'No paper title found. Please highlight the title manually.' 
        });
      }
    } catch (error) {
      sendResponse({ 
        success: false, 
        error: `Error extracting title: ${error.message}` 
      });
    }
    return true; // Keep channel open for async response
  }
  
  if (request.action === 'extractFromSelection') {
    // Used by context menu when text is selected
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      const selectedText = selection.toString().trim();
      if (isValidTitle(selectedText)) {
        sendResponse({ success: true, title: selectedText });
      } else {
        sendResponse({ 
          success: false, 
          error: 'Selected text is too short. Please select the full paper title.' 
        });
      }
    } else {
      // Fallback to normal extraction
      const title = extractTitle();
      if (title && isValidTitle(title)) {
        sendResponse({ success: true, title: title });
      } else {
        sendResponse({ 
          success: false, 
          error: 'No paper title found. Please highlight the title manually.' 
        });
      }
    }
    return true;
  }
});

