$file = "D:\TSDownloader\personal software\for claude\bank-posting-app\app-engine.js"
$content = Get-Content $file -Raw

$oldSync = @'
      if (ops.length) {
        let done = 0;
        for (let i = 0; i < ops.length; i += 500) {
          setSyncProg({ phase: `Sending ${done.toLocaleString()}/${ops.length.toLocaleString()}`, pct: Math.round((done / ops.length) * 90) });
          const chunk = ops.slice(i, i + 500);
          const out = await remote('push', { ops: chunk });
          rejected = rejected.concat(out.rejected || []);
          done += chunk.length;
        }
        state.syncBase = sent;
      }'@

$newSync = Get-Content "D:\TSDownloader\personal software\for claude\bank-posting-app\sync-replacement.js" -Raw

$newContent = $content -replace [regex]::Escape($oldSync), $newSync
[System.IO.File]::WriteAllText($file + ".new", $newContent, [System.Text.Encoding]::UTF8)
Move-Item ($file + ".new") $file -Force