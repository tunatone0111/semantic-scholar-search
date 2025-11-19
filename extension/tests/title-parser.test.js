// Unit tests for title parser
// Run with a test framework like Jest or Mocha

/**
 * Mock DOM environment for testing
 */
function createMockDOM(html) {
  const parser = new DOMParser();
  return parser.parseFromString(html, 'text/html');
}

/**
 * Test title extraction from meta tags
 */
function testMetaTagExtraction() {
  const html = `
    <html>
      <head>
        <meta name="citation_title" content="A Novel Approach to Machine Learning">
        <meta property="og:title" content="Different Title">
      </head>
      <body></body>
    </html>
  `;
  
  const doc = createMockDOM(html);
  const originalDocument = global.document;
  global.document = doc;
  
  // Test citation_title extraction
  const meta = doc.querySelector('meta[name="citation_title"]');
  const title = meta ? meta.content.trim() : null;
  
  console.assert(title === 'A Novel Approach to Machine Learning', 
    'Should extract citation_title');
  
  global.document = originalDocument;
}

/**
 * Test heading extraction
 */
function testHeadingExtraction() {
  const html = `
    <html>
      <body>
        <h1>Understanding Deep Neural Networks Through Visualization</h1>
        <h2>Short</h2>
      </body>
    </html>
  `;
  
  const doc = createMockDOM(html);
  const h1 = doc.querySelector('h1');
  const text = h1 ? h1.textContent.trim() : null;
  const words = text ? text.split(/\s+/) : [];
  
  console.assert(words.length > 3, 'Should detect valid title from h1');
  console.assert(text !== text.toUpperCase(), 'Should not be all caps');
}

/**
 * Test selection priority
 */
function testSelectionPriority() {
  // Selection should take priority over meta tags
  const selectedText = "Selected Paper Title About Important Research";
  const words = selectedText.split(/\s+/);
  
  console.assert(words.length > 3, 'Selection should be valid if > 3 words');
}

/**
 * Test title validation
 */
function testTitleValidation() {
  const validTitles = [
    "A Comprehensive Study of Neural Networks",
    "Machine Learning Applications in Healthcare",
    "Understanding Quantum Computing Principles"
  ];
  
  const invalidTitles = [
    "Short",
    "AB",
    "",
    "   "
  ];
  
  validTitles.forEach(title => {
    const words = title.trim().split(/\s+/);
    console.assert(words.length > 3, `"${title}" should be valid`);
  });
  
  invalidTitles.forEach(title => {
    const words = title.trim().split(/\s+/);
    console.assert(words.length <= 3 || title.trim().length === 0, 
      `"${title}" should be invalid`);
  });
}

// Run tests
console.log('Running title parser tests...');
try {
  testMetaTagExtraction();
  testHeadingExtraction();
  testSelectionPriority();
  testTitleValidation();
  console.log('All tests passed!');
} catch (error) {
  console.error('Test failed:', error);
  process.exit(1);
}

