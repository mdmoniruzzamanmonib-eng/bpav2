const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\app-report.js';
const content = fs.readFileSync(filePath, 'utf8');

// Find and replace the Sister Concern section in fillSummary
const oldSisterSection = `    // Section 2: Sister concern transfer \u2014 rows = target concern (total-desc), cols = source bank
    const sisTotals = new Map();
    const sisCell = new Map(); // target -> Map(source -> amt)
    (model.sisPairs || []).forEach((p) => {
      sisTotals.set(p.target, (sisTotals.get(p.target) || 0) + p.amt);
      if (!sisCell.has(p.target)) sisCell.set(p.target, new Map());
      const m = sisCell.get(p.target);
      m.set(p.source, (m.get(p.source) || 0) + p.amt);
    });
    const sisCols = [...sisTotals.keys()].sort((a, b) => sisTotals.get(b) - sisTotals.get(a));
    writeMatrix('SISTER CONCERN TRANSFER ANALYSIS', 'FFC6EFCE', sisCols,
      (x) => sisCols.map((c) => (sisCell.get(c) && sisCell.get(c).get(x.bank)) || 0), { leadTotal: true });`;

// Check if the exact text exists
if (!content.includes(oldSisterSection)) {
  console.log('Old section not found exactly, searching...');
  const idx = content.indexOf('SISTER CONCERN TRANSFER ANALYSIS');
  if (idx >= 0) {
    console.log('Found nearby text:');
    console.log(content.substring(idx, idx + 600));
  }
  process.exit(1);
}

const newSisterSection = `    // Section 2: Sister concern transfer \u2014 rows = target concern (total-desc), cols = source bank
    // Raw data: group = "SISTER CONCERN BALANCE", Particulars = sister concern name (target)
    // sisPairs: { target: concern, source: bank, amt }
    const sisTotals = new Map();      // target concern -> total amt
    const sisBankTotals = new Map();  // source bank -> total amt
    const sisCell = new Map();        // target -> Map(source -> amt)
    (model.sisPairs || []).forEach((p) => {
      sisTotals.set(p.target, (sisTotals.get(p.target) || 0) + p.amt);
      sisBankTotals.set(p.source, (sisBankTotals.get(p.source) || 0) + p.amt);
      if (!sisCell.has(p.target)) sisCell.set(p.target, new Map());
      const m = sisCell.get(p.target);
      m.set(p.source, (m.get(p.source) || 0) + p.amt);
    });
    // Rows = target concerns (sorted by total descending)
    const sisRows = [...sisTotals.keys()].sort((a, b) => sisTotals.get(b) - sisTotals.get(a));
    // Columns = source banks (sorted alphabetically)
    const sisBanks = [...sisBankTotals.keys()].sort();
    // Write matrix with rows = concerns, cols = banks
    writeMatrixSister(sisRows, sisBanks, sisCell, sisTotals, sisBankTotals);`;

// Also need to add the writeMatrixSister function
const writeMatrixSisterFunc = `
  /* ---------- Sister Concern Matrix (rows=concerns, cols=banks) ---------- */
  function writeMatrixSister(sisRows, sisBanks, sisCell, sisTotals, sisBankTotals) {
    const bannerTitle = 'SISTER CONCERN TRANSFER ANALYSIS';
    const hdrColor = 'FFC6EFCE';
    const T = thin('FFCBD5E1');

    // Title row
    ws.mergeCells(r, 1, r, 4 + sisBanks.length);
    const bCell = ws.getCell(r, 1);
    bCell.value = bannerTitle;
    bCell.font = { bold: true, size: 12, color: { argb: 'FF0F172A' } };
    bCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2E8F0' } };
    bCell.alignment = { vertical: 'middle', horizontal: 'left' };
    ws.getRow(r).height = 22;
    r++;

    // Header row
    const hr = r, hRow = ws.getRow(hr);
    // SL No, Sister Concern Name, Total Transfer, [Bank1, Bank2, ...], Total
    const headers = ['SL No', 'Sister Concern Name', 'Total Transfer', ...sisBanks, 'Total'];
    headers.forEach((t, i) => {
      const cell = hRow.getCell(i + 1);
      cell.value = t;
      cell.font = { bold: true, size: 10, color: { argb: 'FF0F172A' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: hdrColor } };
      cell.alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
      cell.border = T;
    });
    hRow.height = 34;
    r++;

    // Set column widths
    ws.getColumn(1).width = 7;
    ws.getColumn(2).width = 35;
    ws.getColumn(3).width = 18;
    for (let c = 4; c <= 3 + sisBanks.length + 1; c++) ws.getColumn(c).width = 18;

    const rStart = r;
    const colTotals = sisBanks.map(() => 0);
    let grand = 0;

    // Data rows: each row = one target concern
    sisRows.forEach((concern, idx) => {
      const row = ws.getRow(r);
      const rowTotal = sisTotals.get(concern) || 0;
      grand += rowTotal;

      // SL No
      const c1 = row.getCell(1); c1.value = idx + 1; c1.alignment = { horizontal: 'center' }; c1.border = T;
      // Sister Concern Name
      const c2 = row.getCell(2); c2.value = concern; c2.font = { bold: true }; c2.border = T;
      // Total Transfer (row total)
      const c3 = row.getCell(3); c3.value = rowTotal; c3.numFmt = NUMFMT; c3.font = { bold: true, color: { argb: 'FF0F172A' } }; c3.border = T;

      // Bank columns
      sisBanks.forEach((bank, j) => {
        const val = (sisCell.get(concern) && sisCell.get(concern).get(bank)) || 0;
        colTotals[j] += val;
        const cell = row.getCell(4 + j);
        cell.value = val; cell.numFmt = NUMFMT; cell.border = T;
      });

      // Row Total (same as Total Transfer)
      const tc = row.getCell(4 + sisBanks.length);
      tc.value = rowTotal; tc.numFmt = NUMFMT; tc.font = { bold: true }; tc.border = T;

      r++;
    });

    // Bottom Total row
    const tr = r, totRow = ws.getRow(tr);
    totRow.getCell(2).value = 'Total';
    totRow.getCell(2).font = { bold: true, size: 11 };
    // Total Transfer column total = grand total
    const tc3 = totRow.getCell(3);
    tc3.value = grand; tc3.numFmt = NUMFMT; tc3.font = { bold: true, size: 11, color: { argb: 'FF0F172A' } };
    tc3.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD2E4FF' } };
    tc3.border = { top: { style: 'medium' }, bottom: { style: 'double' }, left: T.left, right: T.right };

    // Bank column totals
    sisBanks.forEach((bank, j) => {
      const cell = totRow.getCell(4 + j);
      cell.value = colTotals[j]; cell.numFmt = NUMFMT;
      cell.font = { bold: true, size: 11 };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD2E4FF' } };
      cell.border = { top: { style: 'medium' }, bottom: { style: 'double' }, left: T.left, right: T.right };
    });

    // Bottom right Total = grand
    const tcr = totRow.getCell(4 + sisBanks.length);
    tcr.value = grand; tcr.numFmt = NUMFMT;
    tcr.font = { bold: true, size: 11 };
    tcr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD2E4FF' } };
    tcr.border = { top: { style: 'medium' }, bottom: { style: 'double' }, left: T.left, right: T.right };

    r += 2;
  }

`;

// Replace the sister section
let newContent = content.replace(oldSisterSection, newSisterSection);

// Add the new function before fillSummary ends (find the closing of fillSummary)
const fillSummaryEnd = newContent.indexOf('  /* ---------- workbook ---------- */');
if (fillSummaryEnd > 0) {
  newContent = newContent.slice(0, fillSummaryEnd) + writeMatrixSisterFunc + newContent.slice(fillSummaryEnd);
}

fs.writeFileSync(filePath, newContent, 'utf8');
console.log('SUCCESS: Updated Sister Concern Transfer Analysis');