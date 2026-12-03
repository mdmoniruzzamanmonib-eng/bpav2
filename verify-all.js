const fs = require('fs');

// Check all files including index.html
const files = [
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-sync.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-report.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\server\\Code.gs',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\bank-rules.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-backup.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\index.html'
];

const badPatterns = [
  'â€"', 'â€œ', 'â€', 'â€š', 'â€ž', 'â€¡', 'â€˜', 'â€™', 'â€¢', 'â€¦', 'â€ ',
  'Ã©', 'Ã¨', 'Ã ', 'Ã§', 'Ã±',
  'â˜', 'âš ', 'â†’', 'â€"', 'â€˜', 'â€™', 'â€œ', 'â€', 'â€š', 'â€ž', 'â€¡', 'â€˜', 'â€™', 'â€¢', 'â€¦', 'â€ ',
  'â–', 'âœ', 'â—', 'â˜', 'â™', 'âž',
  'â–œ', 'â–¬', 'â–¼', 'â–¶', 'â–ˆ', 'â–˜', 'â––', 'â—',
  'â™¥', 'â™¦', 'â˜…', 'â˜†', 'âœ…', 'âœ—', 'âš¡', 'âš“', 'âœ¨',
  'âœ"', 'âœ', 'âœ•', 'âœ—', 'âœ˜', 'âœ™', 'âœš', 'âœ›', 'âœœ', 'âœ', 'âœž', 'âœŸ', 'âœ ', 'âœ¡', 'âœ¢', 'âœ£', 'âœ¤', 'âœ¥', 'âœ¦', 'âœ§', 'âœ¨', 'âœ©', 'âœª', 'âœ«', 'âœ¬', 'âœ­', 'âœ®', 'âœ¯', 'âœ°', 'âœ±', 'âœ²', 'âœ³', 'âœ´', 'âœµ', 'âœ¶', 'âœ·', 'âœ¸', 'âœ¹', 'âœº', 'âœ»', 'âœ¼', 'âœ½', 'âœ¾', 'âœ¿',
  'âž•', 'âž–', 'âž—', 'âž˜', 'âž™', 'âžš', 'âž›', 'âžœ', 'âž', 'âžž', 'âžŸ', 'âž ', 'âž¡', 'âž¢', 'âž£', 'âž¤', 'âž¥', 'âž¦', 'âž§', 'âž¨', 'âž©', 'âžª', 'âž«', 'âž¬', 'âž­', 'âž®', 'âž¯', 'âž°', 'âž±', 'âž²'
];

let totalIssues = 0;

files.forEach(filePath => {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let fileIssues = 0;
    for (const pattern of badPatterns) {
      if (content.includes(pattern)) {
        console.log(`ISSUE in ${filePath}: "${pattern}"`);
        fileIssues++;
        totalIssues++;
      }
    }
    if (fileIssues === 0) {
      console.log(`CLEAN: ${filePath}`);
    }
  } catch (err) {
    console.log(`ERROR ${filePath}: ${err.message}`);
  }
});

console.log(`\nTotal issues found: ${totalIssues}`);
if (totalIssues === 0) {
  console.log('✅ ALL FILES ARE CLEAN - Pure English/UTF-8 only!');
}