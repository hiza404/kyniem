export function setupVoucherListeners(getDynamicPrice) {
    const voucherInput = document.getElementById('voucherCode');
    if (voucherInput && typeof getDynamicPrice === 'function') {
        voucherInput.addEventListener('change', () => updateTotalPrice(getDynamicPrice));
    }
}

export async function loadUserVouchers(getDynamicPrice) {
    if (typeof getDynamicPrice === 'function') {
        updateTotalPrice(getDynamicPrice);
    }
    return [];
}

export function getFinalPrice(basePrice = 0) {
    return Number(basePrice) || 0;
}

export function updateTotalPrice(getDynamicPrice) {
    const base = typeof getDynamicPrice === 'function' ? Number(getDynamicPrice()) || 0 : 0;
    const totalEl = document.getElementById('totalPrice');
    if (totalEl) {
        totalEl.textContent = base.toLocaleString('vi-VN') + 'đ';
    }
    return base;
}

export function getSelectedVoucherCode() {
    return null;
}

export function getSelectedVoucherInfo() {
    return null;
}
