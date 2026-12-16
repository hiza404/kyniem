// Local Winter Backgrounds (SVG Gradients + Scenery)
function makeBgDataUri(topColor, midColor, botColor, stars = true) {
  const starSvg = stars
    ? '<circle cx="80" cy="90" r="2" fill="#fff" opacity=".7"/><circle cx="210" cy="140" r="1.5" fill="#fff" opacity=".6"/><circle cx="520" cy="80" r="2.2" fill="#fff" opacity=".8"/><circle cx="640" cy="190" r="1.8" fill="#fff" opacity=".6"/><circle cx="380" cy="60" r="1.5" fill="#fff" opacity=".5"/>'
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 736 981"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${topColor}"/><stop offset="55%" stop-color="${midColor}"/><stop offset="100%" stop-color="${botColor}"/></linearGradient></defs><rect width="736" height="981" fill="url(#g)"/>${starSvg}<path d="M0,830 Q180,770 370,820 T736,800 L736,981 L0,981 Z" fill="rgba(255,255,255,0.14)"/></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

window.WINTER_BACKGROUNDS = [
  { id: 'snow-night', label: 'Đêm tuyết xanh', top: '#0f172a', mid: '#1e3a5f', bot: '#334155', thumb: makeBgDataUri('#0f172a', '#1e3a5f', '#334155') },
  { id: 'wine-velvet', label: 'Nhung đỏ rượu', top: '#2b0710', mid: '#590d22', bot: '#800f2f', thumb: makeBgDataUri('#2b0710', '#590d22', '#800f2f') },
  { id: 'aurora', label: 'Cực quang', top: '#071b26', mid: '#0d4f4f', bot: '#1b263b', thumb: makeBgDataUri('#071b26', '#0d4f4f', '#1b263b') },
  { id: 'midnight-gold', label: 'Đêm vàng ấm', top: '#14110f', mid: '#2c221e', bot: '#4a3525', thumb: makeBgDataUri('#14110f', '#2c221e', '#4a3525') },
  { id: 'emerald', label: 'Rừng thông', top: '#052e16', mid: '#064e3b', bot: '#0f172a', thumb: makeBgDataUri('#052e16', '#064e3b', '#0f172a') },
  { id: 'frost-blue', label: 'Băng tuyết', top: '#172554', mid: '#1d4ed8', bot: '#93c5fd', thumb: makeBgDataUri('#172554', '#1d4ed8', '#60a5fa') }
];
