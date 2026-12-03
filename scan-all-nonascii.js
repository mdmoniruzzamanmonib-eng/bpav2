const fs = require('fs');
const path = require('path');

const folder = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app';

// Recursively get all files except node_modules and .git
function getAllFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.git' && entry.name !== '.claude') {
        getAllFiles(fullPath, files);
      }
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

const allFiles = getAllFiles(folder);
console.log('Files found:', allFiles.length);
allFiles.forEach(f => console.log(' -', f));
console.log('==============================\n');

let totalIssues = 0;
const allUniqueChars = {};

allFiles.forEach(filePath => {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const nonAscii = [];

    for (let i = 0; i < content.length; i++) {
      const code = content.charCodeAt(i);
      if (code > 127) {
        nonAscii.push({
          char: content[i],
          code: code,
          hex: code.toString(16).toUpperCase(),
          pos: i
        });
      }
    }

    if (nonAscii.length > 0) {
      const relPath = path.relative(folder, filePath);
      console.log(`\n📄 ${relPath} - ${nonAscii.length} non-ASCII chars:`);
      const uniqueChars = {};
      nonAscii.forEach(n => {
        const key = n.char + ' (U+' + n.hex + ')';
        if (!uniqueChars[key]) uniqueChars[key] = 0;
        uniqueChars[key]++;
        if (!allUniqueChars[key]) allUniqueChars[key] = 0;
        allUniqueChars[key]++;
      });
      Object.entries(uniqueChars).forEach(([ch, count]) => {
        console.log(`   "${ch}" × ${count}`);
      });
      totalIssues += nonAscii.length;
    } else {
      const relPath = path.relative(folder, filePath);
      console.log(`✅ ${relPath} - CLEAN`);
    }
  } catch (err) {
    console.log(`❌ ${filePath} - Error: ${err.message}`);
  }
});

console.log('\n==============================');
console.log(`Total non-ASCII characters: ${totalIssues}`);
console.log('\nAll unique non-ASCII chars found:');
Object.entries(allUniqueChars).forEach(([ch, count]) => {
  console.log(`   "${ch}" × ${count}`);
});

if (totalIssues === 0) {
  console.log('\n✅ ALL FILES ARE PURE ASCII/ENGLISH!');
} else {
  console.log('\n⚠️  Non-ASCII characters still exist!');
}