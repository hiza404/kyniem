window.buildTreeLines = function (rawText, style = 'letters') {
  const clean = String(rawText || 'An Nhiên').trim();
  if (!clean) return ['An Nhiên'];

  if (style === 'words') {
    const words = clean.split(/\s+/);
    return words.map((_, i) => words.slice(0, i + 1).join(' '));
  }
  if (style === 'prefix') {
    const chars = Array.from(clean.replace(/\s+/g, ''));
    return chars.slice(0, 9).map((_, i) => chars.slice(0, i + 1).join(''));
  }
  if (style === 'suffix') {
    const chars = Array.from(clean.replace(/\s+/g, ''));
    return chars.slice(0, 9).map((_, i) => chars.slice(chars.length - 1 - i).join(''));
  }
  // default: 'letters' — mỗi dòng thêm một chữ cái hoặc ghép từng cụm tự nhiên
  const chars = Array.from(clean);
  if (chars.length <= 8) {
    return chars.map((_, i) => chars.slice(0, i + 1).join(''));
  }
  const words = clean.split(/\s+/);
  const rows = [];
  let acc = '';
  for (const w of words) {
    acc = acc ? acc + ' ' + w : w;
    rows.push(acc);
  }
  if (rows.length < 3) {
    return chars.slice(0, 9).map((_, i) => chars.slice(0, i + 1).join(''));
  }
  return rows;
};

window.TREE_TEMPLATES = [
  { id: 'stained-glass', name: 'Thông kính màu', kind: 'stained', accent: '#ffd166', glow: '#f59e0b', bg: 'rgba(255,209,102,0.1)', top: 'star' },
  { id: 'street-lamp', name: 'Lời chúc dưới đèn', kind: 'keepsake', accent: '#9be7ff', glow: '#38bdf8', bg: 'rgba(56,189,248,0.06)', top: 'snowflake' },
  { id: 'peppermint', name: 'Kẹo bạc hà', kind: 'keepsake', accent: '#ffccd5', glow: '#fb7185', bg: 'rgba(244,63,94,0.08)', top: 'star' },
  { id: 'snow-globe', name: 'Quả cầu tuyết', kind: 'keepsake', accent: '#bae6fd', glow: '#7dd3fc', bg: 'rgba(186,230,253,0.08)', top: 'snowflake', globe: true },
  { id: 'warm-candle', name: 'Ánh nến vàng', kind: 'keepsake', accent: '#fde68a', glow: '#f59e0b', bg: 'rgba(251,191,36,0.08)', top: 'star' },
  { id: 'ice-crystal', name: 'Pha lê tuyết', kind: 'keepsake', accent: '#e0f2fe', glow: '#60a5fa', bg: 'rgba(96,165,250,0.08)', top: 'snowflake' },
  { id: 'velvet-bow', name: 'Nơ nhung đỏ', kind: 'keepsake', accent: '#fecdd3', glow: '#e11d48', bg: 'rgba(225,29,72,0.08)', top: 'bow' }
];
