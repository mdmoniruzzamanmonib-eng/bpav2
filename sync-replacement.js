      if (ops.length) {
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
      }