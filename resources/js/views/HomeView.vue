<template>
  <div class="relative">
    <!-- Ambient Sakura Background Blobs -->
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div class="animate-float-slow absolute -top-24 -left-24 h-96 w-96 rounded-full bg-pink-200/35 blur-3xl"></div>
      <div class="animate-float-reverse absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-rose-200/30 blur-3xl"></div>
      <div class="animate-float-slow absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-pink-100/45 blur-3xl"></div>
    </div>

    <!-- Header -->
    <header class="sakura-glass sticky top-0 z-50 border-b border-pink-100/80 shadow-xs">
      <div class="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-6 py-3">
        <RouterLink to="/" class="group flex items-center gap-2 text-[26px] text-[#f43f7e]" style="font-family: 'Pacifico', cursive">
          <img src="/assets/images/logo-dlove.png" alt="DLove" class="h-8 w-auto transition duration-300 group-hover:scale-110 group-hover:rotate-6">
          <span class="animate-shimmer-text">DLove</span>
        </RouterLink>

        <nav class="hidden items-center gap-7 text-sm font-medium text-gray-700 md:flex">
          <a href="#san-pham" class="transition hover:-translate-y-0.5 hover:text-[#f43f7e]">Sản phẩm</a>
          <a href="#huong-dan" class="transition hover:-translate-y-0.5 hover:text-[#f43f7e]">Ý tưởng quà tặng</a>
          <a href="#san-pham" class="transition hover:-translate-y-0.5 hover:text-[#f43f7e]">Mẫu 3D nổi bật</a>
          <a href="#huong-dan" class="transition hover:-translate-y-0.5 hover:text-[#f43f7e]">Về chúng tôi</a>
        </nav>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white/90 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:-translate-y-0.5 hover:border-[#f43f7e] hover:bg-[#fff0f5] hover:text-[#f43f7e]"
            @click="openManageModal"
          >
            🎁 Quản lý
          </button>
          <RouterLink
            to="/editor"
            class="animate-pulse-soft inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-br from-[#f43f7e] to-[#ec4899] px-4 py-2 text-xs font-bold text-white shadow-md shadow-pink-500/25 transition hover:-translate-y-0.5 hover:brightness-105"
          >
            🌸 Tạo quà ngay
          </RouterLink>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-pink-200/60 bg-gradient-to-br from-pink-100/45 via-rose-50/35 to-white/45 px-6 py-16 backdrop-blur-[2px] lg:py-20">
      <div class="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div data-aos="fade-right" data-aos-duration="900">
          <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#db2767] shadow-xs backdrop-blur-sm">
            <span class="inline-block animate-bounce">🌸</span>
            Mùa Xuân Hoa Anh Đào · Tạo món quà từ trái tim
          </div>
          <h1 class="mb-5 text-4xl leading-[1.15] font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-[54px]">
            Không chỉ là <span class="animate-shimmer-text">món quà.</span><br>
            Là cả <span class="text-[#f43f7e]">mùa xuân</span> kỷ niệm.
          </h1>
          <p class="mb-8 max-w-lg text-base leading-relaxed text-gray-600">
            Đắm mình trong sắc hoa anh đào bay rợp trời, chọn mẫu website 3D lung linh, tự tay chỉnh sửa lời chúc, tải lên hình ảnh, video, nhạc nền và nhận ngay link + mã QR để gửi tặng người thương.
          </p>
          <div class="flex flex-wrap gap-3.5">
            <a
              href="#san-pham"
              class="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-[#f43f7e] via-[#ec4899] to-[#fb7185] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-pink-500/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-500/40"
            >
              Khám phá mẫu mùa xuân →
            </a>
            <RouterLink
              to="/editor"
              class="inline-flex items-center gap-2 rounded-2xl border border-pink-200 bg-white/90 px-6 py-3.5 text-sm font-semibold text-gray-700 shadow-xs backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#f43f7e] hover:bg-[#fff0f5] hover:text-[#f43f7e]"
            >
              ✨ Tùy chỉnh từ đầu
            </RouterLink>
          </div>
        </div>

        <div class="relative flex justify-center" data-aos="zoom-in-left" data-aos-duration="1000">
          <div class="animate-float-slow relative w-full max-w-[490px]">
            <div class="absolute -inset-4 rounded-[34px] bg-gradient-to-tr from-pink-300/45 via-rose-200/35 to-amber-100/45 blur-2xl"></div>
            <div class="sakura-glass relative flex h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-[28px] border-2 border-white/90 bg-gradient-to-br from-[#fff0f6] via-[#ffe2ee] to-[#ffd1e3] shadow-2xl shadow-pink-500/20">
              <!-- Corner floating sparkles & spinning mini hearts -->
              <span class="animate-spin-orbit-fast absolute top-6 left-9 text-2xl opacity-85">💖</span>
              <span class="animate-spin-orbit-reverse absolute top-8 right-10 text-2xl opacity-85">💕</span>
              <span class="animate-spin-orbit-fast absolute right-12 bottom-10 text-2xl opacity-85">💗</span>
              <span class="animate-spin-orbit-reverse absolute bottom-14 left-10 text-xl opacity-80">💓</span>

              <!-- Outer Orbiting Hearts Ring (counter-clockwise) -->
              <div class="animate-spin-orbit-reverse pointer-events-none absolute flex h-[280px] w-[280px] items-center justify-center rounded-full border border-dashed border-pink-300/45">
                <span class="animate-spin-orbit absolute -top-3 left-1/2 -translate-x-1/2 text-xl">💖</span>
                <span class="animate-spin-orbit absolute top-1/2 -right-3 -translate-y-1/2 text-lg">🌸</span>
                <span class="animate-spin-orbit absolute -bottom-3 left-1/2 -translate-x-1/2 text-xl">💗</span>
                <span class="animate-spin-orbit absolute top-1/2 -left-3 -translate-y-1/2 text-lg">💕</span>
                <span class="animate-spin-orbit absolute top-7 right-7 text-base">🩷</span>
                <span class="animate-spin-orbit absolute bottom-7 left-7 text-base">✨</span>
              </div>

              <!-- Inner Orbiting Hearts Ring (clockwise) -->
              <div class="animate-spin-orbit pointer-events-none absolute flex h-[205px] w-[205px] items-center justify-center rounded-full border border-pink-200/60">
                <span class="animate-spin-orbit-reverse absolute -top-2.5 left-1/2 -translate-x-1/2 text-lg">❤️</span>
                <span class="animate-spin-orbit-reverse absolute top-1/2 -right-2.5 -translate-y-1/2 text-base">💓</span>
                <span class="animate-spin-orbit-reverse absolute -bottom-2.5 left-1/2 -translate-x-1/2 text-lg">💖</span>
                <span class="animate-spin-orbit-reverse absolute top-1/2 -left-2.5 -translate-y-1/2 text-base">💗</span>
              </div>

              <!-- Central Glowing 3D Heart -->
              <div class="animate-heart-3d relative z-10 flex items-center justify-center">
                <div class="animate-ping absolute h-32 w-32 rounded-full bg-pink-400/25"></div>
                <svg viewBox="0 0 200 185" class="h-36 w-36 drop-shadow-[0_18px_28px_rgba(244,63,126,0.45)] transition duration-500 hover:scale-110">
                  <defs>
                    <radialGradient id="heartGrad" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stop-color="#ff9ec4" />
                      <stop offset="45%" stop-color="#f43f7e" />
                      <stop offset="100%" stop-color="#be123c" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M100 175 C100 175 18 122 18 62 C18 28 45 8 72 8 C88 8 96 18 100 28 C104 18 112 8 128 8 C155 8 182 28 182 62 C182 122 100 175 100 175 Z"
                    fill="url(#heartGrad)"
                  />
                  <ellipse cx="64" cy="46" rx="18" ry="10" transform="rotate(-28 64 46)" fill="rgba(255,255,255,0.42)" />
                </svg>
              </div>
              <div class="relative z-10 mt-3 rounded-full bg-white/85 px-4 py-1 text-xs font-bold text-[#db2767] shadow-xs">
                Gửi trọn yêu thương 💌
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Catalog -->
    <section id="san-pham" class="mx-auto max-w-[1220px] px-6 py-14">
      <div
        class="sakura-glass rounded-[28px] border border-[#ffd6e5] p-6 shadow-xl shadow-pink-500/5 sm:p-9"
        data-aos="fade-up"
      >
        <div class="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 class="text-2xl font-extrabold text-gray-900">🌸 Bộ sưu tập mẫu quà tặng</h2>
            <p class="text-xs text-gray-500">Chọn mẫu yêu thích để tùy biến nội dung, ảnh, video và tạo mã QR tức thì</p>
          </div>
          <span class="inline-flex w-fit items-center rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-[#db2767]">
            Tìm thấy {{ filteredTemplates.length }} sản phẩm
          </span>
        </div>

        <div class="relative mb-4">
          <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm opacity-60">🔍</span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm mẫu (VD: Hoa anh đào, Valentine, sinh nhật, Noel, 20/10...)"
            class="w-full rounded-2xl border border-pink-200 bg-white/95 py-3.5 pr-4 pl-11 text-sm outline-none transition focus:border-[#f43f7e] focus:ring-4 focus:ring-pink-100"
          >
        </div>

        <div class="mb-6 flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="rounded-full border px-4 py-1.5 text-xs font-semibold transition duration-200 hover:-translate-y-0.5"
            :class="cat === activeCategory
              ? 'border-[#f43f7e] bg-gradient-to-r from-[#f43f7e] to-[#ec4899] text-white shadow-md shadow-pink-500/20'
              : 'border-pink-200 bg-white/90 text-gray-700 hover:border-[#f43f7e] hover:text-[#f43f7e]'"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(tpl, index) in filteredTemplates"
            :key="tpl.id"
            data-aos="fade-up"
            :data-aos-delay="(index % 3) * 90"
            class="group flex flex-col overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-pink-300 hover:shadow-2xl hover:shadow-pink-500/15"
          >
            <div class="relative h-56 overflow-hidden bg-[#140814]">
              <img
                :src="tpl.thumbnail"
                :alt="tpl.name"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              >
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition group-hover:opacity-40"></div>
              <span class="absolute top-3 right-3 rounded-full bg-gradient-to-r from-[#f43f7e] to-[#ec4899] px-3 py-1 text-xs font-bold text-white shadow-md">
                {{ tpl.priceLabel || 'Miễn phí' }}
              </span>
            </div>

            <div class="flex flex-1 flex-col p-5">
              <h3 class="mb-1.5 text-lg font-bold text-gray-900 transition group-hover:text-[#f43f7e]">{{ tpl.name }}</h3>
              <p class="mb-5 flex-1 text-sm text-gray-500">{{ tpl.description }}</p>
              <div class="flex gap-2.5">
                <RouterLink
                  :to="{ path: '/editor', query: { template: tpl.id } }"
                  class="inline-flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-[#f43f7e] to-[#ec4899] px-3.5 py-2.5 text-xs font-bold text-white shadow-md shadow-pink-500/20 transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  Tạo quà tặng →
                </RouterLink>
                <a
                  :href="`${tpl.viewerPath || '/viewer.html'}?template=${encodeURIComponent(tpl.id)}`"
                  target="_blank"
                  class="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:bg-[#fff0f5] hover:text-[#f43f7e]"
                >
                  ↗ Xem mẫu
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3 Steps -->
    <section id="huong-dan" class="px-6 py-16 text-center">
      <div data-aos="fade-up">
        <div class="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#ffe8f0] px-4 py-1.5 text-xs font-semibold text-[#db2767]">
          🌸 Dễ dàng &amp; Nhanh chóng
        </div>
        <h2 class="mb-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Chỉ <span class="animate-shimmer-text">3 bước</span> để tạo một món quà
        </h2>
        <p class="mb-10 text-sm text-gray-500">Không cần biết lập trình. Không cần thiết kế.</p>
      </div>

      <div class="mx-auto grid max-w-[1180px] grid-cols-1 gap-6 text-left md:grid-cols-3">
        <div
          data-aos="fade-up"
          data-aos-delay="0"
          class="rounded-2xl border border-pink-100 bg-white/90 p-7 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-pink-500/10"
        >
          <div class="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#f43f7e] to-[#ec4899] text-sm font-extrabold text-white shadow-md shadow-pink-500/25">01</div>
          <h3 class="mb-2 text-lg font-bold text-gray-900">Bước 1: Chọn mẫu</h3>
          <p class="text-sm text-gray-500">Chọn mẫu website phù hợp với dịp: Mùa Xuân Hoa Anh Đào, Sinh nhật, Valentine, Giáng Sinh, Tết...</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          class="rounded-2xl border border-pink-100 bg-white/90 p-7 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-pink-500/10"
        >
          <div class="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#f43f7e] to-[#ec4899] text-sm font-extrabold text-white shadow-md shadow-pink-500/25">02</div>
          <h3 class="mb-2 text-lg font-bold text-gray-900">Bước 2: Nhập nội dung</h3>
          <p class="text-sm text-gray-500">Thêm lời chúc, hình ảnh, video, nhạc nền và tùy chỉnh mật khẩu để món quà trở nên thật riêng biệt và đầy cảm xúc.</p>
        </div>
        <div
          data-aos="fade-up"
          data-aos-delay="240"
          class="rounded-2xl border border-pink-100 bg-white/90 p-7 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-pink-500/10"
        >
          <div class="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#f43f7e] to-[#ec4899] text-sm font-extrabold text-white shadow-md shadow-pink-500/25">03</div>
          <h3 class="mb-2 text-lg font-bold text-gray-900">Bước 3: Tạo link &amp; mã QR</h3>
          <p class="text-sm text-gray-500">Nhận ngay link chia sẻ và mã QR đẹp mắt để gửi tặng người thương qua Zalo, Messenger hoặc in lên thiệp chỉ trong vài giây.</p>
        </div>
      </div>
    </section>

    <footer class="border-t border-pink-100 bg-white/80 px-6 py-8 text-center text-xs text-gray-500 backdrop-blur-sm">
      🌸 DLove Sakura Edition · Laravel 13 + Vue 3 + AOS · Tự tạo website quà tặng 3D, chỉnh sửa ảnh/video &amp; chia sẻ mã QR.
    </footer>

    <!-- Modal Quản lý -->
    <Transition name="modal-pop">
      <div
        v-if="showManage"
        class="fixed inset-0 z-[70] flex items-center justify-center bg-gray-900/55 p-5 backdrop-blur-xs"
        @click.self="showManage = false"
      >
        <div class="flex max-h-[85vh] w-full max-w-[680px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div class="flex items-center justify-between border-b border-pink-100 px-5 py-4">
            <h3 class="text-lg font-bold text-gray-900">🎁 Danh sách quà tặng đã tạo</h3>
            <button
              type="button"
              class="h-8 w-8 rounded-full bg-gray-100 text-sm transition hover:bg-pink-100 hover:text-[#f43f7e]"
              @click="showManage = false"
            >
              ✕
            </button>
          </div>

          <div class="overflow-y-auto p-5">
            <p v-if="loadingGifts" class="text-sm text-gray-500">Đang tải danh sách...</p>
            <p v-else-if="!gifts.length" class="text-sm text-gray-500">
              Chưa có món quà nào được lưu. Hãy bấm <b>Tạo quà ngay</b> để bắt đầu!
            </p>
            <div
              v-for="g in gifts"
              :key="g.id"
              class="mb-2.5 flex items-center justify-between gap-3 rounded-xl border border-pink-100 p-3.5 transition hover:bg-[#fff9fb]"
            >
              <div>
                <div class="text-sm font-bold text-gray-900">{{ g.appTitle || 'Món Quà Nhỏ' }}</div>
                <div class="text-xs text-gray-500">ID: {{ g.id }} · Mẫu: {{ g.templateName || 'Tùy chỉnh' }}</div>
              </div>
              <div class="flex gap-2">
                <a
                  :href="`${g.viewerPath || '/viewer.html'}?id=${encodeURIComponent(g.id)}`"
                  target="_blank"
                  class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-[#f43f7e] hover:text-[#f43f7e]"
                >
                  Mở
                </a>
                <button
                  type="button"
                  class="rounded-lg bg-[#f43f7e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#db2767]"
                  @click="copyGiftLink(g.id)"
                >
                  {{ copiedId === g.id ? 'Đã chép!' : 'Copy link' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import AOS from 'aos';
import { DLOVE_TEMPLATES } from '../data/templates';

const categories = ['Tất cả danh mục', 'Tình yêu', 'Thiệp cưới', 'Ngày Phụ Nữ', 'Valentine', 'Sinh nhật', 'Ngày Nhà Giáo', 'Lễ hội', 'Tết', '3D'];
const activeCategory = ref('Tất cả danh mục');
const searchQuery = ref('');

const filteredTemplates = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  return DLOVE_TEMPLATES.filter((t) => {
    const matchCat =
      activeCategory.value === 'Tất cả danh mục' ||
      t.category === activeCategory.value ||
      (t.tags && t.tags.includes(activeCategory.value));
    const matchSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
});

const showManage = ref(false);
const loadingGifts = ref(false);
const gifts = ref([]);
const copiedId = ref(null);

async function openManageModal() {
  showManage.value = true;
  loadingGifts.value = true;
  try {
    const res = await fetch('/api/gifts').then((r) => r.json());
    gifts.value = (res && res.data) || [];
  } catch {
    gifts.value = [];
  } finally {
    loadingGifts.value = false;
  }
}

function copyGiftLink(id) {
  const url = `${window.location.origin}/viewer.html?id=${encodeURIComponent(id)}`;
  navigator.clipboard.writeText(url);
  copiedId.value = id;
  setTimeout(() => {
    if (copiedId.value === id) copiedId.value = null;
  }, 1800);
}

onMounted(() => {
  AOS.refresh();
});
</script>

<style scoped>
.modal-pop-enter-active,
.modal-pop-leave-active {
  transition: opacity 0.22s ease;
}
.modal-pop-enter-from,
.modal-pop-leave-to {
  opacity: 0;
}
</style>
