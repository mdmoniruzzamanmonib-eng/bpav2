const fs = require('fs');

// Fix encoding issues in multiple files
const files = [
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-sync.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-report.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\server\\Code.gs',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\bank-rules.js',
  'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-backup.js'
];

const replacements = {
  'â€"': '—',
  'â€œ': '"',
  'â€': '"',
  'â€š': "'",
  'â€ž': '"',
  'â€¡': "'",
  'â€˜': "'",
  'â€™': "'",
  'â€¢': '•',
  'â€¦': '…',
  'â€ ': ' ',
  'Ã©': 'é',
  'Ã¨': 'è',
  'Ã ': 'à',
  'Ã§': 'ç',
  'Ã±': 'ñ',
  'â€¢': '•',
  'â€¢': '•',
  'â˜': '☁',
  'âš ': '⚠',
  'â†’': '→',
  'â€"': '—',
  'â€˜': "'",
  'â€™': "'",
  'â€œ': '"',
  'â€': '"',
  'â€š': "'",
  'â€ž': '"',
  'â€¡': "'",
  'â€˜': "'",
  'â€™': "'",
  'â€¢': '•',
  'â€¦': '…',
  'â€ ': ' ',
  'Ã©': 'é',
  'Ã¨': 'è',
  'Ã ': 'à',
  'Ã§': 'ç',
  'Ã±': 'ñ'
};

files.forEach(filePath => {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let newContent = content;
    let changed = false;

    for (const [bad, good] of Object.entries(replacements)) {
      if (newContent.includes(bad)) {
        newContent = newContent.replace(new RegExp(bad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), good);
        changed = true;
      }
    }

    if (changed) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Fixed encoding in: ${filePath}`);
    } else {
      console.log(`No encoding issues found in: ${filePath}`);
    }
  } catch (err) {
    console.log(`Error processing ${filePath}: ${err.message}`);
  }
});

console.log('Done fixing encoding!');