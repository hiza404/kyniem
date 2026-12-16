(function () {
  var params = new URLSearchParams(location.search);
  var giftId = params.get('id');
  var isPreview = params.get('preview') === '1';

  function mapToGeneric(c) {
    if (!c) return null;
    if (c.appTitle) document.title = c.appTitle;
    var imgs = (c.sphereImages && c.sphereImages.length) ? c.sphereImages : [];
    var rainImgs = (c.flyingImages && c.flyingImages.length) ? c.flyingImages : imgs;
    var texts = (c.morphTexts && c.morphTexts.length) ? c.morphTexts : [];
    var l = c.letter || {};
    return {
      websiteId: c.websiteId || 'custom',
      appTitle: c.appTitle || 'DLove',
      websiteTitle: c.appTitle || 'DLove',
      enablePasscode: !!c.enablePasscode,
      passcode: c.passcode || '0000',
      passcodeTitle: c.passcodeTitle || 'Nhập mật khẩu',
      passcodeSubtitle: c.passcodeSubtitle || '',
      enableMorphEffect: c.enableMorphEffect !== false,
      morphTexts: texts,
      flyingTexts: texts,
      messages: texts.map(function (t, i) { return { id: i + 1, side: 'left', text: t, delay: i === 0 ? 0 : 1200 }; }),
      particleImage: c.particleImage || '',
      enableSphere: c.enableSphere !== false,
      enableSphereFlyingImages: c.enableSphereFlyingImages !== false,
      enableRain: c.enableSphereFlyingImages !== false,
      sphereImages: imgs,
      bouquetImages: imgs.slice(0, 6),
      bouquetCutouts: imgs.slice(0, 6).map(function () { return false; }),
      flyingImages: rainImgs,
      enableLetter: c.enableLetter !== false,
      letter: {
        text: l.text || '',
        image: l.image || '',
        photo: l.image || '',
        video: l.video || '',
        caption: l.caption || '♥',
        envelope: {
          topLine: 'Dành tặng bạn',
          headline: c.appTitle || 'DLove',
          bottomLine: l.caption || 'Một chút yêu thương'
        }
      },
      bgMusic: c.bgMusic || '',
      bgVolume: c.bgVolume ?? 0.55,
      palette: c.palette || 'navyvang',
      showWatermark: false
    };
  }

  if (isPreview) {
    try {
      var raw = localStorage.getItem('WOMENDAY_CONFIG');
      if (raw) {
        var mapped = mapToGeneric(JSON.parse(raw));
        window.APP_CONFIG = mapped;
        window.DEFAULT_APP_CONFIG = mapped;
      }
    } catch (e) {}
  }

  var origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf('apiv2.deargift.online') !== -1 || url.indexOf('api.deargift.online') !== -1) {
      var cfg = null;
      if (isPreview) {
        try {
          var raw = localStorage.getItem('WOMENDAY_CONFIG');
          if (raw) cfg = mapToGeneric(JSON.parse(raw));
        } catch (e) {}
      } else if (giftId) {
        try {
          var r = await origFetch('/api/gifts/' + encodeURIComponent(giftId));
          var j = await r.json();
          if (j && j.success && j.data) cfg = mapToGeneric(j.data);
        } catch (e) {}
      }
      if (cfg) {
        return new Response(JSON.stringify({ success: true, data: cfg }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }
    return origFetch(input, init);
  };
})();
