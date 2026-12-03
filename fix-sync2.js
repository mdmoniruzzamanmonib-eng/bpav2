const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js';

const content = fs.readFileSync(filePath, 'utf8');

// Add a new function for full data sync and modify syncNow to use it
const oldPrepare = `    try {
      const admin = isAdminUser();
      const sent = snapshotNow();
      const ops = canEdit() ? window.BPASync.diffToOps(state.syncBase || emptyBase(), sent, admin) : [];`;

const newPrepare = `    try {
      const admin = isAdminUser();
      const sent = snapshotNow();

      // If this is initial sync (no syncBase) or opts.fullSync, send everything in one bulkReplace
      const isInitialSync = !state.syncBase || opts.fullSync;
      let ops = [];
      if (isInitialSync && canEdit()) {
        // Send full dataset as bulkReplace - much faster than diff
        setSyncProg({ phase: 'Preparing full sync', pct: 5 });
        const out = await remote('push', {
          ops: [{
            type: 'entry.bulkReplace',
            entries: sent.entries || []
          }]
        });
        state.syncBase = sent;
        state.syncRev = out.rev || 0;
        if (window.BPASync) window.BPASync.dbSet('sync_base_v1', { snap: state.syncBase, rev: state.syncRev });
        setSyncProg({ phase: 'Full sync sent, receiving merged data', pct: 50 });
      } else {
        ops = canEdit() ? window.BPASync.diffToOps(state.syncBase || emptyBase(), sent, admin) : [];
      }`;

if (content.includes(oldPrepare)) {
    const newContent = content.replace(oldPrepare, newPrepare);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('SUCCESS: Added bulkReplace support for initial sync');
} else {
    console.log('ERROR: Could not find the old prepare block');
    const idx = content.indexOf('const admin = isAdminUser()');
    if (idx >= 0) {
        console.log('Found at index:', idx);
        console.log(content.substring(idx, idx + 300));
    }
}