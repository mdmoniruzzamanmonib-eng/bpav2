const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js';

const content = fs.readFileSync(filePath, 'utf8');

// Update the initial sync to use pullAll instead of pull
const oldPull = `        setSyncProg({ phase: 'Full sync sent, receiving merged data', pct: 50 });
      } else {
        ops = canEdit() ? window.BPASync.diffToOps(state.syncBase || emptyBase(), sent, admin) : [];
      }
      let rejected = [];
      if (ops.length) {`;

const newPull = `        setSyncProg({ phase: 'Full sync sent, receiving merged data', pct: 50 });
        // Use pullAll for initial sync to get everything in one go
        const pulled = await remote('pullAll', {});
        if (pulled && pulled.data) {
          applyServerData(pulled.data || {}, pulled.me, pulled.full, pulled.rev);
          renderCurrentView();
          updateHeaderBadges();
          applyUserChrome();
          result = { ok: true, pushed: sent.entries?.length || 0, rejected: [] };
          setSyncProg({ msg: '\u2601 Synced ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), bad: false, pct: 100, phase: 'Done' });
          return result;
        }
      } else {
        ops = canEdit() ? window.BPASync.diffToOps(state.syncBase || emptyBase(), sent, admin) : [];
      }
      let rejected = [];
      if (ops.length) {`;

if (content.includes(oldPull)) {
    const newContent = content.replace(oldPull, newPull);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('SUCCESS: Updated initial sync to use pullAll');
} else {
    console.log('ERROR: Could not find the old pull block');
    const idx = content.indexOf('Full sync sent, receiving merged data');
    if (idx >= 0) {
        console.log('Found at index:', idx);
        console.log(content.substring(idx, idx + 300));
    }
}