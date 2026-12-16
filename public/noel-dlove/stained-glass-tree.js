window.buildStainedGlassTreeSvg = function (lines, color = '#ffd166') {
  const safeLines = (lines && lines.length ? lines : ['Noel']).slice(0, 10);
  const startY = -((safeLines.length - 1) * 18) / 2 + 12;
  const textEls = safeLines.map((line, i) => {
    const y = startY + i * 24;
    const esc = String(line).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<text x="0" y="${y}" text-anchor="middle" fill="${color}" font-family="'Playfair Display', Georgia, serif" font-weight="700" font-size="${Math.max(15, 23 - i * 0.6)}">${esc}</text>`;
  }).join('');

  return `
    <g>
      <polygon points="0,-165 -125,135 125,135" fill="rgba(255,215,120,0.08)" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="0,-125 -90,50 90,50" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.6"/>
      <rect x="-14" y="135" width="28" height="34" rx="4" fill="#b45309" stroke="${color}" stroke-width="2"/>
      <polygon points="0,-195 6,-177 24,-177 10,-166 15,-148 0,-159 -15,-148 -10,-166 -24,-177 -6,-177" fill="#ffe27a" stroke="#fff7cc" stroke-width="1.5"/>
      ${textEls}
    </g>
  `;
};
