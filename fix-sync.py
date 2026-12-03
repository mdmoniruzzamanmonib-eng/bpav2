import re

file_path = r"D:\TSDownloader\personal software\for claude\bank-posting-app\app-engine.js"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

old_sync = """      if (ops.length) {
        let done = 0;
        for (let i = 0; i < ops.length; i += 500) {
          setSyncProg({ phase: `Sending ${done.toLocaleString()}/${ops.length.toLocaleString()}`, pct: Math.round((done / ops.length) * 90) });
          const chunk = ops.slice(i, i + 500);
          const out = await remote('push', { ops: chunk });
          rejected = rejected.concat(out.rejected || []);
          done += chunk.length;
        }
        state.syncBase = sent;
      }"""

new_sync = """      if (ops.length) {
        // Group ops by type for bulk processing
        const addOps = ops.filter(o => o.type === 'entry.add');
        const updateOps = ops.filter(o => o.type === 'entry.update');
        const otherOps = ops.filter(o => o.type !== 'entry.add' && o.type !== 'entry.update');

        if (addOps.length) {
          setSyncProg({ phase: `Bulk adding ${addOps.length} entries`, pct: 10 });
          const out = await remote('push', { ops: [{ type: 'entry.bulkAdd', entries: addOps.map(o => o.entry) }] });
          rejected = rejected.concat(out.rejected || []);
        }
        if (updateOps.length) {
          setSyncProg({ phase: `Bulk updating ${updateOps.length} entries`, pct: 30 });
          const out = await remote('push', { ops: [{ type: 'entry.bulkUpdate', patches: updateOps.map(o => ({ id: o.id, patch: o.patch })) }] });
          rejected = rejected.concat(out.rejected || []);
        }
        if (otherOps.length) {
          let done = 0;
          for (let i = 0; i < otherOps.length; i += 2000) {
            setSyncProg({ phase: `Sending ${done.toLocaleString()}/${otherOps.length.toLocaleString()}`, pct: Math.round(50 + (done / otherOps.length) * 40) });
            const chunk = otherOps.slice(i, i + 2000);
            const out = await remote('push', { ops: chunk });
            rejected = rejected.concat(out.rejected || []);
            done += chunk.length;
          }
        }
        state.syncBase = sent;
      }"""

if old_sync in content:
    content = content.replace(old_sync, new_sync)
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("SUCCESS: Replaced sync logic")
else:
    print("ERROR: Could not find the old sync block")
    # Try to find similar
    idx = content.find("if (ops.length)")
    if idx >= 0:
        print("Found at index:", idx)
        print(content[idx:idx+500])
