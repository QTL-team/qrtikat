// Print sheet layout and PDF export. All sizes in mm.
const PAPERS = { a4: [210, 297], letter: [215.9, 279.4] };
const GAP = 4;
const MARGIN = 10;

export function sheetLayout({ paper = 'a4', stampW, stampH, gap = GAP, margin = MARGIN }) {
  const size = PAPERS[paper];
  if (!size) throw new RangeError(`Unknown paper: ${paper}`);
  const [pageW, pageH] = size;
  const empty = { pageW, pageH, cols: 0, rows: 0, count: 0, items: [] };
  if (!(stampW > 0 && stampH > 0)) return empty;

  const cols = Math.max(0, Math.floor((pageW - 2 * margin + gap) / (stampW + gap)));
  const rows = Math.max(0, Math.floor((pageH - 2 * margin + gap) / (stampH + gap)));
  if (!cols || !rows) return empty;

  // Centre the whole block on the page.
  const x0 = (pageW - (cols * stampW + (cols - 1) * gap)) / 2;
  const y0 = (pageH - (rows * stampH + (rows - 1) * gap)) / 2;
  const items = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      items.push({ x: x0 + c * (stampW + gap), y: y0 + r * (stampH + gap) });

  return { pageW, pageH, cols, rows, count: items.length, items };
}

// Corner ticks sit outside each stamp and stop short of the next stamp's ticks.
function drawCutMarks(doc, x, y, w, h, gap) {
  const off = 0.5;
  const len = Math.min(3, gap / 2 - off - 0.25);
  if (len <= 0) return;
  const corners = [
    [x, y, -1, -1],
    [x + w, y, 1, -1],
    [x, y + h, -1, 1],
    [x + w, y + h, 1, 1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    doc.line(cx + dx * off, cy, cx + dx * (off + len), cy);
    doc.line(cx, cy + dy * off, cx, cy + dy * (off + len));
  }
}

export async function makeSheet({ png, stampW, stampH, paper = 'a4', cutMarks = true }) {
  const { jsPDF } = await import('jspdf');
  const layout = sheetLayout({ paper, stampW, stampH });
  if (!layout.count) throw new RangeError('Stamp does not fit on the paper');

  const doc = new jsPDF({ unit: 'mm', format: [layout.pageW, layout.pageH], orientation: 'portrait' });
  doc.setLineWidth(0.1);
  doc.setDrawColor(170);
  // Same alias each time, so jsPDF embeds the picture once.
  for (const { x, y } of layout.items) {
    doc.addImage(png, 'PNG', x, y, stampW, stampH, 'stamp', 'NONE');
    if (cutMarks) drawCutMarks(doc, x, y, stampW, stampH, GAP);
  }
  return doc.output('blob');
}
