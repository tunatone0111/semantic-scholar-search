// Popup script for browser action
document.addEventListener('DOMContentLoaded', async () => {
  const statusEl = document.getElementById('status');
  const titleDisplayEl = document.getElementById('title-display');
  const errorMessageEl = document.getElementById('error-message');
  const openButton = document.getElementById('open-button');

  // Show loading state
  statusEl.textContent = 'Extracting paper title...';
  statusEl.className = 'status loading';

  try {
    // Get active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Request title extraction from content script
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'extractTitle' });
    
    if (response.success && response.title) {
      // Success: show title and enable button
      statusEl.textContent = 'Title found!';
      statusEl.className = 'status success';
      titleDisplayEl.textContent = response.title;
      titleDisplayEl.classList.add('show');
      openButton.disabled = false;
      openButton.textContent = 'Open in Semantic Scholar';
      
      // Store title for button click
      openButton.dataset.title = response.title;
    } else {
      // Error: show message
      statusEl.textContent = 'Failed to extract title';
      statusEl.className = 'status error';
      errorMessageEl.textContent = response.error || 'Please highlight the paper title manually and try again.';
      errorMessageEl.classList.add('show');
    }
  } catch (error) {
    statusEl.textContent = 'Error';
    statusEl.className = 'status error';
    errorMessageEl.textContent = `Failed to communicate with page: ${error.message}. Make sure you're on a valid page.`;
    errorMessageEl.classList.add('show');
  }

  // Handle open button click
  openButton.addEventListener('click', async () => {
    const title = openButton.dataset.title;
    if (title) {
      // Send message to background to open Semantic Scholar
      chrome.runtime.sendMessage({ 
        action: 'openSemanticScholar', 
        title: title 
      });
      window.close();
    }
  });
});

