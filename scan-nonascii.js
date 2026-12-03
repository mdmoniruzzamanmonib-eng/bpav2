const fs = require('fs');
const path = require('path');

const folder = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app';

// Get all files in folder (not subfolders like .claude)
const files = fs.readdirSync(folder).filter(f => {
  const fullPath = path.join(folder, f);
  return fs.statSync(fullPath).isFile();
});

console.log('Files found:', files.join(', '));
console.log('==============================\n');

let totalIssues = 0;

files.forEach(file => {
  const filePath = path.join(folder, file);
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const nonAscii = [];

    for (let i = 0; i < content.length; i++) {
      const code = content.charCodeAt(i);
      if (code > 127) {
        nonAscii.push({
          char: content[i],
          code: code,
          hex: code.toString(16),
          pos: i
        });
      }
    }

    if (nonAscii.length > 0) {
      console.log(`\n📄 ${file} - ${nonAscii.length} non-ASCII chars found:`);
      // Show unique characters
      const uniqueChars = {};
      nonAscii.forEach(n => {
        const key = n.char + ' (U+' + n.hex + ')';
        if (!uniqueChars[key]) uniqueChars[key] = 0;
        uniqueChars[key]++;
      });
      Object.entries(uniqueChars).forEach(([ch, count]) => {
        console.log(`   "${ch}" × ${count}`);
      });
      totalIssues += nonAscii.length;
    } else {
      console.log(`✅ ${file} - CLEAN (no non-ASCII)`);
    }
  } catch (err) {
    console.log(`❌ ${file} - Error: ${err.message}`);
  }
});

console.log('\n==============================');
console.log(`Total non-ASCII characters found: ${totalIssues}`);
if (totalIssues === 0) {
  console.log('✅ ALL FILES ARE PURE ASCII/ENGLISH!');
} else {
  console.log('⚠️  Non-ASCII characters still exist!');
}