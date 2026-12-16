export function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve('');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(file);
    });
}

export async function uploadImageToR2(file) {
    if (typeof file === 'string') return file;
    return fileToBase64(file);
}

export async function uploadAudioToR2(file) {
    if (typeof file === 'string') return file;
    return fileToBase64(file);
}

export function buildV2Config(rawConfig = {}) {
    return Object.assign({}, rawConfig);
}

export async function createWebsiteV2(payload = {}) {
    const cfg = payload.config || payload;
    const json = JSON.stringify(cfg);
    const encoded = btoa(unescape(encodeURIComponent(json)));
    const shareUrl = `${window.location.origin}${window.location.pathname}#config=${encoded}`;
    return {
        success: true,
        data: {
            websiteId: 'local-' + Date.now(),
            url: shareUrl,
            shareUrl
        }
    };
}
