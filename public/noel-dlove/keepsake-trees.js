window.buildKeepsakeTreeSvg = function (template, lines, customColor) {
  const safeLines = (lines && lines.length ? lines : ['An Nhiên']).slice(0, 10);
  const accent = customColor || template.accent || '#8be9fd';
  const glow = template.glow || accent;
  const bg = template.bg || 'none';
  const font = template.font || "'Mali', 'Be Vietnam Pro', sans-serif";

  const n = safeLines.length;
  const stepY = Math.min(26, Math.max(17, 195 / Math.max(n, 1)));
  const startY = -((n - 1) * stepY) / 2 + 10;

  const textEls = safeLines.map((line, i) => {
    const y = startY + i * stepY;
    const esc = String(line).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const fSize = Math.max(14, Math.min(24, 24 - n * 0.4));
    return `<text x="0" y="${y}" text-anchor="middle" fill="${accent}" font-family="${font}" font-weight="700" font-size="${fSize}" style="filter: drop-shadow(0 0 8px ${glow});">${esc}</text>`;
  }).join('');

  const topOrnament = template.top === 'snowflake'
    ? `<g transform="translate(0,-152)" stroke="${accent}" stroke-width="3" stroke-linecap="round" fill="none" style="filter:drop-shadow(0 0 8px ${glow})"><line x1="0" y1="-22" x2="0" y2="22"/><line x1="-19" y1="-11" x2="19" y2="11"/><line x1="-19" y1="11" x2="19" y2="-11"/><path d="M-5,-15 L0,-10 L5,-15 M-5,15 L0,10 L5,15"/></g>`
    : template.top === 'bow'
      ? `<g transform="translate(0,-155)"><path d="M0,0 C-18,-18 -30,-2 -12,10 Z M0,0 C18,-18 30,-2 12,10 Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.5"/><circle cx="0" cy="2" r="5" fill="#ef4444"/></g>`
      : `<polygon points="0,-182 6,-164 24,-164 10,-153 15,-135 0,-146 -15,-135 -10,-153 -24,-164 -6,-164" fill="#ffe27a" stroke="#fff7cc" stroke-width="1.5"/>`;

  const globeRing = template.globe
    ? `<circle cx="0" cy="-10" r="175" fill="rgba(180,235,255,0.08)" stroke="rgba(220,245,255,0.55)" stroke-width="3"/><rect x="-75" y="155" width="150" height="24" rx="10" fill="#1e3a5f" stroke="${accent}" stroke-width="1.5"/>`
    : '';

  const outline = `<path d="M0,-130 Q-48,-55 -85,-20 Q-58,-15 -108,45 Q-72,50 -132,120 L132,120 Q72,50 108,45 Q58,-15 85,-20 Q48,-55 0,-130 Z" fill="${bg}" stroke="${accent}" stroke-width="3.2" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px ${glow})"/>
    <line x1="-8" y1="120" x2="-8" y2="152" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="8" y1="120" x2="8" y2="152" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`;

  const lamps = [
    [-45, -35], [45, -35], [-75, 35], [75, 35], [-102, 102], [102, 102], [0, -85]
  ].map(([lx, ly], idx) => `<circle class="glass-lamp" cx="${lx}" cy="${ly}" r="4.2" fill="${idx % 2 ? '#ffe27a' : accent}" style="--twinkle-period:${(1.8 + idx * 0.25).toFixed(2)}s;--twinkle-delay:${(idx * 0.2).toFixed(2)}s"/>`).join('');

  return `<g>${globeRing}${outline}${lamps}${topOrnament}${textEls}</g>`;
};
