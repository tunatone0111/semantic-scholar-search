// Background service worker for Chrome extension

/**
 * Opens Semantic Scholar search tab with deduplication
 * @param {string} title - Paper title to search for
 */
async function openSemanticScholarTab(title) {
  const encodedTitle = encodeURIComponent(title);
  const searchUrl = `https://www.semanticscholar.org/search?q=${encodedTitle}`;

  try {
    // Check if a tab with this URL already exists
    // Query all tabs (we have tabs permission) to find Semantic Scholar search tabs
    const tabs = await chrome.tabs.query({});
    
    for (const tab of tabs) {
      if (tab.url && tab.url.startsWith('https://www.semanticscholar.org/search')) {
        // Check if the query parameter matches (handle both encoded and decoded)
        const urlObj = new URL(tab.url);
        const existingQuery = urlObj.searchParams.get('q');
        if (existingQuery && decodeURIComponent(existingQuery) === title) {
          // Tab exists, activate it
          await chrome.tabs.update(tab.id, { active: true });
          await chrome.windows.update(tab.windowId, { focused: true });
          return { success: true, reused: true, tabId: tab.id };
        }
      }
    }

    // No existing tab, create new one
    const newTab = await chrome.tabs.create({ url: searchUrl });
    return { success: true, reused: false, tabId: newTab.id };
  } catch (error) {
    // Handle permission errors
    if (error.message.includes('permission') || error.message.includes('Cannot access')) {
      throw new Error('Permission denied. Please grant tabs permission in extension settings.');
    }
    throw error;
  }
}

/**
 * Shows a notification
 * @param {string} message - Notification message
 * @param {string} type - 'success' or 'error'
 */
async function showNotification(message, type = 'success') {
  const notificationId = `semantic-scholar-${Date.now()}`;
  
  await chrome.notifications.create(notificationId, {
    type: 'basic',
    iconUrl: 'icons/icon48.png',
    title: 'Semantic Scholar Search',
    message: message,
    priority: type === 'error' ? 2 : 1
  });

  // Auto-close after 3 seconds
  setTimeout(() => {
    chrome.notifications.clear(notificationId);
  }, 3000);
}

// Handle messages from popup or content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openSemanticScholar') {
    openSemanticScholarTab(request.title)
      .then(result => {
        sendResponse(result);
      })
      .catch(error => {
        sendResponse({ success: false, error: error.message });
      });
    return true; // Keep channel open for async response
  }
});

// Set up context menu on extension install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'search-semantic-scholar',
    title: 'Search in Semantic Scholar',
    contexts: ['selection', 'page']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const startTime = Date.now();
  
  try {
    let title = null;
    
    // If text is selected, use it directly
    if (info.selectionText && info.selectionText.trim().split(/\s+/).length > 3) {
      title = info.selectionText.trim();
    } else {
      // Otherwise, request extraction from content script
      try {
        const response = await chrome.tabs.sendMessage(tab.id, { 
          action: 'extractFromSelection' 
        });
        if (response.success && response.title) {
          title = response.title;
        }
      } catch (error) {
        // Content script might not be available, try normal extraction
        const response = await chrome.tabs.sendMessage(tab.id, { 
          action: 'extractTitle' 
        });
        if (response.success && response.title) {
          title = response.title;
        }
      }
    }

    if (!title) {
      const elapsed = Date.now() - startTime;
      if (elapsed < 500) {
        await new Promise(resolve => setTimeout(resolve, 500 - elapsed));
      }
      await showNotification(
        'No paper title found. Please highlight the title and try again.',
        'error'
      );
      return;
    }

    // Open Semantic Scholar tab
    const result = await openSemanticScholarTab(title);
    
    const elapsed = Date.now() - startTime;
    if (elapsed < 500) {
      await new Promise(resolve => setTimeout(resolve, 500 - elapsed));
    }
    
    if (result.success) {
      await showNotification(
        result.reused 
          ? 'Opened existing Semantic Scholar tab' 
          : 'Opened Semantic Scholar search',
        'success'
      );
    }
  } catch (error) {
    const elapsed = Date.now() - startTime;
    if (elapsed < 500) {
      await new Promise(resolve => setTimeout(resolve, 500 - elapsed));
    }
    await showNotification(
      `Error: ${error.message}`,
      'error'
    );
  }
});

