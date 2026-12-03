const fs = require('fs');

// Check all files for special characters
const files = [
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-sync.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-report.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\server\\Code.gs',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\bank-rules.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-backup.js'
];

const badPatterns = [
  'â€"', 'â€œ', 'â€', 'â€š', 'â€ž', 'â€¡', 'â€˜', 'â€™', 'â€¢', 'â€¦', 'â€ ',
  'Ã©', 'Ã¨', 'Ã ', 'Ã§', 'Ã±',
  'â˜', 'âš ', 'â†’', 'â€"', 'â€˜', 'â€™', 'â€œ', 'â€', 'â€š', 'â€ž', 'â€¡', 'â€˜', 'â€™', 'â€¢', 'â€¦', 'â€ ',
  'â—', 'â–', 'â˜', 'â™', 'âœ', 'âž'
];

files.forEach(filePath => {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let found = false;
    for (const pattern of badPatterns) {
      if (content.includes(pattern)) {
        console.log(`FOUND in ${filePath}: "${pattern}"`);
        found = true;
      }
    }
    if (!found) {
      console.log(`CLEAN: ${filePath}`);
    }
  } catch (err) {
    console.log(`ERROR reading ${filePath}: ${err.message}`);
  }
});

// Verify chunk sizes
console.log('\n--- Verifying chunk sizes ---');

const engineContent = fs.readFileSync('D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js', 'utf8');
if (engineContent.includes('i += 5000)')) console.log('app-engine.js: otherOps chunk = 5000 ✓');
if (engineContent.includes('k += 10000')) console.log('app-engine.js: added chunk = 10000 ✓');

const backupContent = fs.readFileSync('D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-backup.js', 'utf8');
if (backupContent.includes('CH = 15000')) console.log('app-backup.js: Excel export chunk = 15000 ✓');
if (backupContent.includes('CH = 10000')) console.log('app-backup.js: CSV parse chunk = 10000 ✓');

const serverContent = fs.readFileSync('D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\server\\Code.gs', 'utf8');
if (serverContent.includes('waitLock(60000)')) console.log('server/Code.gs: lock timeout = 60000 ✓');

console.log('\nAll verifications complete!');