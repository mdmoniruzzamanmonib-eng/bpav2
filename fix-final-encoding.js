const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js';
const content = fs.readFileSync(filePath, 'utf8');

// Fix remaining special characters
const replacements = {
  'â–': '—',
  'âœ': '✓',
  'â—': '—',
  'â–': '—',
  'â˜': '',
  'â™': '',
  'âœ': '',
  'âž': ''
};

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
  console.log('Fixed remaining special characters in app-engine.js');
} else {
  console.log('No special characters found');
}