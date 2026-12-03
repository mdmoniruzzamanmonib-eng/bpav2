const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-engine.js';

const content = fs.readFileSync(filePath, 'utf8');

const oldSync = `      if (ops.length) {
        let done = 0;
        for (let i = 0; i < ops.length; i += 500) {
          setSyncProg({ phase: \`Sending \${done.toLocaleString()}/\${ops.length.toLocaleString()}\`, pct: Math.round((done / ops.length) * 90) });
          const chunk = ops.slice(i, i + 500);
          const out = await remote('push', { ops: chunk });
          rejected = rejected.concat(out.rejected || []);
          done += chunk.length;
        }
        state.syncBase = sent;
      }`;

const newSync = `      if (ops.length) {
        // Group ops by type for bulk processing
        const addOps = ops.filter(o => o.type === 'entry.add');
        const updateOps = ops.filter(o => o.type === 'entry.update');
        const otherOps = ops.filter(o => o.type !== 'entry.add' && o.type !== 'entry.update');

        if (addOps.length) {
          setSyncProg({ phase: \`Bulk adding \${addOps.length} entries\`, pct: 10 });
          const out = await remote('push', { ops: [{ type: 'entry.bulkAdd', entries: addOps.map(o => o.entry) }] });
          rejected = rejected.concat(out.rejected || []);
        }
        if (updateOps.length) {
          setSyncProg({ phase: \`Bulk updating \${updateOps.length} entries\`, pct: 30 });
          const out = await remote('push', { ops: [{ type: 'entry.bulkUpdate', patches: updateOps.map(o => ({ id: o.id, patch: o.patch })) }] });
          rejected = rejected.concat(out.rejected || []);
        }
        if (otherOps.length) {
          let done = 0;
          for (let i = 0; i < otherOps.length; i += 2000) {
            setSyncProg({ phase: \`Sending \${done.toLocaleString()}/\${otherOps.length.toLocaleString()}\`, pct: Math.round(50 + (done / otherOps.length) * 40) });
            const chunk = otherOps.slice(i, i + 2000);
            const out = await remote('push', { ops: chunk });
            rejected = rejected.concat(out.rejected || []);
            done += chunk.length;
          }
        }
        state.syncBase = sent;
      }`;

if (content.includes(oldSync)) {
    const newContent = content.replace(oldSync, newSync);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('SUCCESS: Replaced sync logic');
} else {
    console.log('ERROR: Could not find the old sync block');
    const idx = content.indexOf('if (ops.length)');
    if (idx >= 0) {
        console.log('Found at index:', idx);
        console.log(content.substring(idx, idx + 500));
    }
}