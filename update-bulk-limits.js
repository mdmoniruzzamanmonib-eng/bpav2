const fs = require('fs');

// 1. Update app-engine.js - increase chunk sizes for 150,000 rows
const enginePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js';
let engineContent = fs.readFileSync(enginePath, 'utf8');

// Update chunk size from 2000 to 5000 for otherOps
engineContent = engineContent.replace(
  'for (let i = 0; i < otherOps.length; i += 2000) {',
  'for (let i = 0; i < otherOps.length; i += 5000) {'
);

// Update chunk slice from 2000 to 5000
engineContent = engineContent.replace(
  'const chunk = otherOps.slice(i, i + 2000);',
  'const chunk = otherOps.slice(i, i + 5000);'
);

// Update add entries chunk from 5000 to 10000
engineContent = engineContent.replace(
  'for (let k = 0; k < added.length; k += 5000) Array.prototype.push.apply(state.entries, added.slice(k, k + 5000));',
  'for (let k = 0; k < added.length; k += 10000) Array.prototype.push.apply(state.entries, added.slice(k, k + 10000));'
);

fs.writeFileSync(enginePath, engineContent, 'utf8');
console.log('Updated app-engine.js chunk sizes');

// 2. Update app-backup.js - increase Excel chunk size for 150,000 rows
const backupPath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-backup.js';
let backupContent = fs.readFileSync(backupPath, 'utf8');

backupContent = backupContent.replace(
  'const CH = 5000;',
  'const CH = 15000;'
);

backupContent = backupContent.replace(
  'const CH = 4000;',
  'const CH = 10000;'
);

fs.writeFileSync(backupPath, backupContent, 'utf8');
console.log('Updated app-backup.js chunk sizes');

// 3. Update server/Code.gs - increase lock timeout for large operations
const serverPath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\server\\Code.gs';
let serverContent = fs.readFileSync(serverPath, 'utf8');

serverContent = serverContent.replace(
  'lock.waitLock(25000);',
  'lock.waitLock(60000);'
);

fs.writeFileSync(serverPath, serverContent, 'utf8');
console.log('Updated server/Code.gs lock timeout');

console.log('All bulk limits updated for 150,000 rows!');