$file = "D:\TSDownloader\personal software\for claude\bank-posting-app\app-sync.js"
$content = Get-Content $file -Raw
$content = $content -replace 'â€"', '—'
$content = $content -replace 'â€œ', '"'
$content = $content -replace 'â€', '"'
$content = $content -replace 'â€š', "'"
$content = $content -replace 'â€ž', '"'
$content = $content -replace 'â€¡', "'"
$content = $content -replace 'â€˜', "'"
$content = $content -replace 'â€™', "'"
[System.IO.File]::WriteAllText($file, $content, [System.Text.Encoding]::UTF8)