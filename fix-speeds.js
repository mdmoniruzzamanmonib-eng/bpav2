const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js';

const content = fs.readFileSync(filePath, 'utf8');

// Fix 1: autoSyncDelay
const oldAutoSync = `function autoSyncDelay() {
    return state.entries.length > 3000 ? 20000 : 1800;
  }`;
const newAutoSync = `function autoSyncDelay() {
    return 200;
  }`;

// Fix 2: persistState delay
const oldPersist = `state.entries.length > 3000 ? 900 : 250`;
const newPersist = `50`;

let newContent = content;
if (newContent.includes(oldAutoSync)) {
    newContent = newContent.replace(oldAutoSync, newAutoSync);
    console.log('Fixed autoSyncDelay');
} else {
    console.log('Could not find autoSyncDelay');
}

if (newContent.includes(oldPersist)) {
    newContent = newContent.replace(oldPersist, newPersist);
    console.log('Fixed persistState delay');
} else {
    console.log('Could not find persistState delay');
}

fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Done');