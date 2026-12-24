// The home page's scatter plot: one dot per member, Collection Level across
// and trophies up. The axes carry no numbers, so the plot area is fitted to
// the roster it is given. A fixed range drew every member outside it on the
// edge, at a value they do not have.
const PLOT = { left: 60, width: 630, bottom: 222, height: 190 };
const PADDING = 0.04;

function domain(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = (max - min) * PADDING || 1;
  return { min: min - pad, span: max - min + pad * 2 };
}

export function homeScatterPoints(members) {
  const rows = (members || []).filter(
    (m) => Number.isFinite(m.collectionLevel) && Number.isFinite(m.trophies),
  );
  if (!rows.length) return [];
  const x = domain(rows.map((m) => m.collectionLevel));
  const y = domain(rows.map((m) => m.trophies));
  return rows.map((m) => ({
    cx: (PLOT.left + ((m.collectionLevel - x.min) / x.span) * PLOT.width).toFixed(1),
    cy: (PLOT.bottom - ((m.trophies - y.min) / y.span) * PLOT.height).toFixed(1),
    role: m.role,
  }));
}
