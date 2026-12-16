export function showToast(message, type = 'info') {
    let toast = document.getElementById('flower-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'flower-toast';
        toast.style.position = 'fixed';
        toast.style.bottom = '32px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.padding = '8px 18px';
        toast.style.borderRadius = '16px';
        toast.style.color = '#fff';
        toast.style.fontSize = '13px';
        toast.style.zIndex = '99999';
        toast.style.transition = 'opacity 0.25s';
        document.body.appendChild(toast);
    }
    toast.style.background = type === 'error'
        ? 'rgba(220, 38, 38, 0.92)'
        : type === 'success'
            ? 'rgba(22, 163, 74, 0.92)'
            : 'rgba(30, 30, 30, 0.92)';
    toast.textContent = message;
    toast.style.opacity = '1';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.style.opacity = '0';
    }, 2500);
}

export function createPaymentModal() {
    // Local mode: no external payment modal needed
}

export async function processPayment() {
    return { success: true };
}

export function initWebSocket() {
    // Local mode: no external websocket needed
}

export function startPaymentPolling() {
    // Local mode
}

export function cleanupPaymentState() {
    // Local mode
}
