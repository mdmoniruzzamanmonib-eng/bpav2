import re

file_path = r"D:\TSDownloader\personal software\for claude\bank-posting-app\app-sync.js"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix common mojibake patterns (UTF-8 interpreted as Windows-1252)
replacements = {
    'â€"': '—',   # em dash
    'â€œ': '"',   # left double quote
    'â€': '"',    # right double quote
    'â€š': "'",   # single low-9 quote
    'â€ž': '"',   # double low-9 quote
    'â€¡': "'",   # inverted exclamation (actually single quote)
    'â€˜': "'",   # left single quote
    'â€™': "'",   # right single quote
    'â€¢': '•',   # bullet
    'â€¦': '…',   # ellipsis
    'â€ ': ' ',   # non-breaking space
    'Ã©': 'é',
    'Ã¨': 'è',
    'Ã ': 'à',
    'Ã§': 'ç',
    'Ã±': 'ñ',
}

for bad, good in replacements.items():
    content = content.replace(bad, good)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Encoding fixed successfully")