// Simple local background removal helper for uploaded photo stickers (optional)
window.removeImageBackgroundSimple = function (dataUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const d = imgData.data;
      // Sample top-left pixel as background color
      const br = d[0], bg = d[1], bb = d[2];
      for (let i = 0; i < d.length; i += 4) {
        const diff = Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb);
        if (diff < 60) {
          d[i + 3] = 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      resolve(c.toDataURL('image/png'));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
};
