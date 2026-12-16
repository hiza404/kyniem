<template>
  <div class="min-h-screen bg-pink-50/25 pb-16">
    <!-- Topbar -->
    <header class="sakura-glass sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-pink-100 px-6 py-3 shadow-xs">
      <div class="flex items-center gap-3">
        <RouterLink to="/" class="group flex items-center gap-2 text-[22px] text-[#f43f7e]" style="font-family: 'Pacifico', cursive">
          <img src="/assets/images/logo-dlove.png" alt="DLove" class="h-7 w-auto transition group-hover:scale-110">
          <span class="animate-shimmer-text">DLove</span>
        </RouterLink>
        <span class="hidden text-xs font-medium text-gray-400 sm:inline">|</span>
        <span class="hidden text-xs font-bold text-gray-700 sm:inline">{{ currentTemplateName }}</span>
      </div>

      <div class="flex items-center gap-2.5">
        <RouterLink
          to="/"
          class="rounded-full border border-pink-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]"
        >
          ← Chọn mẫu khác
        </RouterLink>
        <button
          type="button"
          :disabled="publishing"
          class="animate-pulse-soft rounded-full bg-gradient-to-br from-[#9e4b68] via-[#db2767] to-[#f43f7e] px-5 py-2 text-xs font-bold text-white shadow-md shadow-pink-500/25 transition hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-60"
          @click="publishGift"
        >
          {{ publishing ? 'Đang lưu...' : '🚀 Tạo Link & Mã QR' }}
        </button>
      </div>
    </header>

    <!-- Studio Header & Step Pills -->
    <div v-if="selectedTemplateId === 'silkgarden'" class="mx-auto max-w-[1280px] px-6 pt-7 pb-2">
      <div class="mb-1 text-[11px] font-bold tracking-widest text-[#b85a7a] uppercase">GỬI TRAO ĐIỀU ĐẸP ĐẼ</div>
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 class="mb-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Vườn hoa <span class="text-[#9e4b68]">của riêng bạn.</span>
          </h1>
          <p class="text-xs text-gray-500">Thêm những bức ảnh. Gửi những điều thương.</p>
        </div>
        <span class="text-xs font-medium text-gray-400">Đã lưu bản nháp</span>
      </div>
    </div>

    <div v-else-if="selectedTemplateId === 'valentine'" class="mx-auto max-w-[1280px] px-6 pt-7 pb-2">
      <h1 class="mb-1.5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
        Đếm ngày yêu · Kỷ niệm, món quà nhỏ
      </h1>
      <p class="mb-4 flex items-center gap-2 text-xs font-medium text-emerald-600">
        <span class="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
        Xem trước trực tiếp, gõ tới đâu hiện tới đó.
      </p>

      <div class="flex flex-wrap gap-2">
        <a href="#sec-v-chat" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          1 💬 Màn tin nhắn
        </a>
        <a href="#sec-v-heart" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          2 💗 Trái tim 3D
        </a>
        <a href="#sec-v-sphere" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          3 🔮 Quả cầu ảnh
        </a>
        <a href="#sec-v-letter" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          4 💌 Thư
        </a>
        <a href="#sec-v-lock" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          5 🔐 Màn mở khoá
        </a>
        <a href="#sec-v-settings" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          ⚙️ Cài đặt chung
        </a>
      </div>
    </div>

    <div v-else class="mx-auto max-w-[1280px] px-6 pt-7 pb-2">
      <h1 class="mb-1.5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
        Tạo món quà dành riêng cho người thương
      </h1>
      <p class="mb-4 flex items-center gap-2 text-xs font-medium text-emerald-600">
        <span class="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
        Sẵn sàng tùy chỉnh · Tự động đồng bộ xem trước
      </p>

      <div class="flex flex-wrap gap-2">
        <a href="#sec-general" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          1 Thông tin &amp; Màu sắc
        </a>
        <a href="#sec-wishes" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          2 Lời chúc ngắn
        </a>
        <a href="#sec-media" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          3 Ảnh &amp; Video kỷ niệm
        </a>
        <a href="#sec-letter" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          4 Lá thư
        </a>
        <a href="#sec-music" class="rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-[#f43f7e] hover:text-[#f43f7e]">
          5 Nhạc nền
        </a>
      </div>
    </div>

    <!-- Main Studio Grid -->
    <main class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-7 px-6 pt-4 lg:grid-cols-[1.25fr_0.75fr]">
      <!-- Dedicated Tạo Vườn Hoa Left Column -->
      <div v-if="selectedTemplateId === 'silkgarden'" class="space-y-5">
        <!-- 1. Ảnh trong khu vườn -->
        <section class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg text-[#9e4b68]">🌸</div>
            <div>
              <h2 class="text-base font-bold text-gray-900">Ảnh trong khu vườn</h2>
              <p class="text-xs text-gray-500">Tối đa 30 ảnh. Chạm ảnh để xem lời nhắn riêng. ({{ form.sphereImages.length }}/30)</p>
            </div>
          </div>

          <div class="rounded-2xl border-2 border-dashed border-pink-200 bg-[#fff5f8]/70 p-6 text-center">
            <div class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100 text-xl font-bold text-[#9e4b68]">+</div>
            <label class="inline-block cursor-pointer rounded-xl bg-[#b84c72] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#9e3f60]">
              Chọn ảnh
              <input type="file" accept="image/*" multiple class="hidden" @change="handleSphereUpload">
            </label>
            <p class="mt-2.5 text-xs text-gray-500">Ảnh của bạn sẽ nở thành một khu vườn.</p>
          </div>

          <div v-if="form.sphereImages.length" class="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
            <div
              v-for="(url, idx) in form.sphereImages"
              :key="'sg-' + idx"
              class="relative aspect-square overflow-hidden rounded-xl border border-pink-100 bg-white"
            >
              <img :src="url" alt="" class="h-full w-full object-cover">
              <button
                type="button"
                class="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 text-[11px] text-white"
                @click="form.sphereImages.splice(idx, 1)"
              >
                ✕
              </button>
            </div>
          </div>

          <div class="mt-4 flex items-center justify-between border-t border-pink-100 pt-4">
            <div>
              <div class="text-sm font-bold text-gray-800">Bó hoa riêng cho mỗi người</div>
              <div class="text-xs text-gray-500">Dùng ảnh của người đang xem để ghép bó hoa.</div>
            </div>
            <input v-model="form.enableSphere" type="checkbox" class="h-5 w-10 accent-[#b84c72]">
          </div>
        </section>

        <!-- 2. Cuộn phim ký ức -->
        <section class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg text-[#9e4b68]">🎞️</div>
              <div>
                <h2 class="text-base font-bold text-gray-900">Cuộn phim ký ức</h2>
                <p class="text-xs text-gray-500">Tối đa 10 ảnh, giữ nguyên nền. ({{ form.flyingImages.length }}/10)</p>
              </div>
            </div>
            <input v-model="form.enableSphereFlyingImages" type="checkbox" class="h-5 w-10 accent-[#b84c72]">
          </div>

          <div class="rounded-2xl border-2 border-dashed border-pink-200 bg-[#fff5f8]/70 p-6 text-center">
            <div class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100 text-xl font-bold text-[#9e4b68]">+</div>
            <label class="inline-block cursor-pointer rounded-xl bg-[#b84c72] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#9e3f60]">
              Chọn ảnh ký ức
              <input type="file" accept="image/*" multiple class="hidden" @change="handleFlyingUpload">
            </label>
            <p class="mt-2.5 text-xs text-gray-500">Tối đa 10 ảnh, giữ nguyên nền.</p>
          </div>

          <div v-if="form.flyingImages.length" class="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
            <div
              v-for="(url, idx) in form.flyingImages"
              :key="'mem-' + idx"
              class="relative aspect-square overflow-hidden rounded-xl border border-pink-100 bg-white"
            >
              <img :src="url" alt="" class="h-full w-full object-cover">
              <button
                type="button"
                class="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 text-[11px] text-white"
                @click="form.flyingImages.splice(idx, 1)"
              >
                ✕
              </button>
            </div>
          </div>
        </section>

        <!-- 3. Lá thư -->
        <section class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg text-[#9e4b68]">🤍</div>
              <h2 class="text-base font-bold text-gray-900">Lá thư</h2>
            </div>
            <input v-model="form.enableLetter" type="checkbox" class="h-5 w-10 accent-[#b84c72]">
          </div>

          <div class="mb-3">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Tiêu đề thư</label>
            <input
              v-model="form.letter.caption"
              type="text"
              placeholder="Gửi người mình thương,"
              class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b84c72]"
            >
          </div>

          <div class="mb-2">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Những điều muốn nói</label>
            <textarea
              v-model="form.letter.text"
              rows="5"
              placeholder="Cảm ơn bạn vì những khoảnh khắc thật đẹp..."
              class="w-full rounded-2xl border border-pink-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#b84c72]"
            ></textarea>
          </div>

          <button
            type="button"
            class="text-xs font-semibold text-[#9e4b68] hover:underline"
            @click="form.letter.text = 'Cảm ơn bạn vì những khoảnh khắc thật đẹp. Mong mỗi ngày của bạn đều có một lý do để mỉm cười.\n\nKhu vườn nhỏ này lưu lại những điều mình luôn muốn giữ.'"
          >
            ♡ Gợi ý thư ⌄
          </button>
        </section>

        <!-- 4. Âm thanh -->
        <section class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg text-[#9e4b68]">🎵</div>
            <h2 class="text-base font-bold text-gray-900">Âm thanh</h2>
          </div>

          <div class="mb-4 inline-flex rounded-full bg-pink-50 p-1">
            <button
              type="button"
              class="rounded-full px-4 py-1.5 text-xs font-semibold transition"
              :class="musicTab === 'library' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500'"
              @click="musicTab = 'library'"
            >
              Nhạc có sẵn
            </button>
            <button
              type="button"
              class="rounded-full px-4 py-1.5 text-xs font-semibold transition"
              :class="musicTab === 'upload' ? 'bg-white text-gray-900 shadow-2xs' : 'text-gray-500'"
              @click="musicTab = 'upload'"
            >
              Nhạc của bạn
            </button>
          </div>

          <div v-if="musicTab === 'library'" class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              v-for="track in gardenTracks"
              :key="track.url"
              type="button"
              class="flex items-center gap-3 rounded-2xl border p-3 text-left transition"
              :class="form.bgMusic === track.url ? 'border-[#b84c72] bg-pink-50/70' : 'border-pink-100 bg-white hover:border-pink-300'"
              @click="form.bgMusic = track.url"
            >
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b84c72] text-xs text-white">▶</span>
              <div class="min-w-0 flex-1">
                <div class="truncate text-xs font-bold text-gray-800">{{ track.name }}</div>
                <div class="text-[11px] text-gray-500">{{ track.meta }}</div>
              </div>
              <span v-if="form.bgMusic === track.url" class="text-xs font-bold text-[#b84c72]">✓</span>
            </button>
          </div>

          <div v-else class="flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-pink-200 bg-[#fff5f8] p-3">
            <label class="cursor-pointer rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:text-[#b84c72]">
              🎵 Tải file MP3
              <input type="file" accept="audio/*" class="hidden" @change="handleSingleUpload($event, (url) => { form.bgMusic = url; })">
            </label>
            <input v-model="form.bgMusic" type="text" placeholder="Đường dẫn file nhạc .mp3" class="flex-1 rounded-lg border border-pink-200 bg-white px-3 py-1.5 text-xs outline-none">
          </div>

          <button
            type="button"
            :disabled="publishing"
            class="mt-5 w-full rounded-2xl bg-[#b84c72] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#9e3f60] disabled:opacity-60"
            @click="publishGift"
          >
            {{ publishing ? 'Đang tạo thiệp...' : 'Xem thử và tạo thiệp' }}
          </button>
          <div class="mt-3 flex items-center justify-between text-xs text-gray-500">
            <button type="button" class="text-[#9e4b68] hover:underline" @click="applyTemplate('silkgarden')">Làm lại từ đầu</button>
            <span>Một món quà, mang dấu ấn của bạn.</span>
          </div>
        </section>
      </div>

      <!-- Dedicated Scrollable Valentine 6-Section Left Column -->
      <div v-else-if="selectedTemplateId === 'valentine'" class="space-y-5">
        <!-- 1. Màn tin nhắn -->
        <section id="sec-v-chat" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">💬</div>
            <div>
              <h2 class="text-base font-bold text-gray-900">1. Màn tin nhắn</h2>
              <p class="text-xs text-gray-500">Tên hiển thị, ảnh đại diện và chuỗi tin nhắn mở đầu</p>
            </div>
          </div>

          <div class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-gray-700">Tên hiển thị trong chat</label>
              <input
                v-model="form.recipientName"
                type="text"
                placeholder="VD: Công chúa xinh đẹp nhất lòng anh"
                class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#f43f7e]"
              >
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-gray-700">Ảnh đại diện</label>
              <div class="flex items-center gap-2">
                <img v-if="form.avatar" :src="form.avatar" alt="" class="h-10 w-10 rounded-full border border-pink-200 object-cover">
                <label class="cursor-pointer rounded-xl bg-[#f43f7e] px-3.5 py-2.5 text-xs font-bold text-white shadow-2xs hover:bg-[#db2767]">
                  📷 Ảnh
                  <input type="file" accept="image/*" class="hidden" @change="handleSingleUpload($event, (url) => form.avatar = url)">
                </label>
              </div>
            </div>
          </div>

          <label class="mb-2 block text-xs font-semibold text-gray-700">Tin nhắn</label>
          <div class="space-y-2">
            <div
              v-for="(msg, idx) in form.morphTexts"
              :key="'vmsg-' + idx"
              class="flex items-center gap-2.5 rounded-2xl border border-pink-100 bg-white px-3.5 py-2"
            >
              <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-xs font-bold text-[#db2767]">{{ idx + 1 }}</span>
              <input
                v-model="form.morphTexts[idx]"
                type="text"
                class="flex-1 bg-transparent text-sm text-gray-800 outline-none"
                placeholder="Nhập tin nhắn..."
              >
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-full bg-pink-50 text-xs font-bold text-[#db2767] hover:bg-pink-100"
                @click="form.morphTexts.splice(idx, 1)"
              >
                ✕
              </button>
            </div>
          </div>

          <div class="mt-3 flex gap-2">
            <button
              type="button"
              class="rounded-xl bg-[#f43f7e] px-4 py-2 text-xs font-bold text-white hover:bg-[#db2767]"
              @click="form.morphTexts.push('Có một bất ngờ nhỏ dành cho em nè ❤️')"
            >
              + Thêm tin nhắn
            </button>
            <button
              type="button"
              class="rounded-xl border border-pink-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:border-[#f43f7e] hover:text-[#f43f7e]"
              @click="form.morphTexts = ['Có một điều này muốn nói với cậu...', 'Mở khoá điện thoại lên đi 🥰']"
            >
              ✨ Gợi ý
            </button>
          </div>
        </section>

        <!-- 2. Trái tim 3D -->
        <section id="sec-v-heart" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">💗</div>
            <div>
              <h2 class="text-base font-bold text-gray-900">2. Trái tim 3D</h2>
              <p class="text-xs text-gray-500">Giữa trái tim sẽ hiện gì? Chọn đếm ngày yêu hoặc tự viết chữ</p>
            </div>
          </div>

          <div class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              class="rounded-2xl border p-3.5 text-left transition"
              :class="form.heart.mode === 'days' ? 'border-[#f43f7e] bg-pink-50/70' : 'border-pink-100 bg-white'"
              @click="form.heart.mode = 'days'"
            >
              <div class="text-xs font-bold text-gray-900">💗 Đếm số ngày yêu</div>
              <div class="mt-0.5 text-[11px] text-gray-500">Số ngày tự tăng thêm mỗi ngày (hôm nay 365, mai 366...)</div>
            </button>
            <button
              type="button"
              class="rounded-2xl border p-3.5 text-left transition"
              :class="form.heart.mode === 'text' ? 'border-[#f43f7e] bg-pink-50/70' : 'border-pink-100 bg-white'"
              @click="form.heart.mode = 'text'"
            >
              <div class="text-xs font-bold text-gray-900">✍️ Tự viết một dòng chữ</div>
              <div class="mt-0.5 text-[11px] text-gray-500">VD: Happy Valentine, Anh yêu Em...</div>
            </button>
          </div>

          <div v-if="form.heart.mode === 'days'" class="mb-4">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Ngày bắt đầu yêu</label>
            <input
              v-model="form.heart.loveStartDate"
              type="date"
              class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#f43f7e]"
            >
          </div>
          <div v-else class="mb-4">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Nội dung hiển thị</label>
            <input
              v-model="form.heart.customText"
              type="text"
              placeholder="Happy Valentine's Day!"
              class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#f43f7e]"
            >
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="flex items-center gap-3 rounded-2xl border border-pink-100 bg-white p-3">
              <label class="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-pink-300 bg-pink-50 text-sm">
                <img v-if="form.heart.heartSideImageLeft" :src="form.heart.heartSideImageLeft" alt="" class="h-full w-full object-cover">
                <span v-else>📷</span>
                <input type="file" accept="image/*" class="hidden" @change="handleSingleUpload($event, (url) => form.heart.heartSideImageLeft = url)">
              </label>
              <input v-model="form.heart.loveNameLeft" type="text" placeholder="Anh" class="min-w-0 flex-1 text-sm font-semibold text-gray-800 outline-none">
            </div>
            <div class="flex items-center gap-3 rounded-2xl border border-pink-100 bg-white p-3">
              <label class="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-pink-300 bg-pink-50 text-sm">
                <img v-if="form.heart.heartSideImageRight" :src="form.heart.heartSideImageRight" alt="" class="h-full w-full object-cover">
                <span v-else>📷</span>
                <input type="file" accept="image/*" class="hidden" @change="handleSingleUpload($event, (url) => form.heart.heartSideImageRight = url)">
              </label>
              <input v-model="form.heart.loveNameRight" type="text" placeholder="Em" class="min-w-0 flex-1 text-sm font-semibold text-gray-800 outline-none">
            </div>
          </div>
        </section>

        <!-- 3. Quả cầu ảnh -->
        <section id="sec-v-sphere" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">🔮</div>
              <div>
                <h2 class="text-base font-bold text-gray-900">3. Quả cầu ảnh</h2>
                <p class="text-xs text-gray-500">Giới hạn 10 ảnh. Click ảnh để đổi hoặc xóa. ({{ form.sphereImages.length }}/10)</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold text-emerald-600">{{ form.enableSphere ? 'Đang có trong quà' : 'Đã tắt' }}</span>
              <input v-model="form.enableSphere" type="checkbox" class="h-5 w-10 accent-[#f43f7e]">
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            <label class="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-pink-300 bg-[#fff5f8] text-xs font-semibold text-[#db2767] transition hover:bg-pink-100/60">
              <span class="mb-1 text-lg">📷</span>
              Thêm ảnh
              <input type="file" accept="image/*" multiple class="hidden" @change="handleSphereUpload">
            </label>
            <div
              v-for="(url, idx) in form.sphereImages"
              :key="'vsph-' + idx"
              class="relative aspect-square overflow-hidden rounded-2xl border border-pink-100 bg-white"
            >
              <img :src="url" alt="" class="h-full w-full object-cover">
              <button
                type="button"
                class="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 text-[11px] text-white"
                @click="form.sphereImages.splice(idx, 1)"
              >
                ✕
              </button>
            </div>
          </div>
        </section>

        <!-- 4. Thư -->
        <section id="sec-v-letter" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">💌</div>
              <h2 class="text-base font-bold text-gray-900">4. Thư</h2>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold text-emerald-600">{{ form.enableLetter ? 'Đang có trong quà' : 'Đã tắt' }}</span>
              <input v-model="form.enableLetter" type="checkbox" class="h-5 w-10 accent-[#f43f7e]">
            </div>
          </div>

          <button
            type="button"
            class="mb-3 w-full rounded-xl border border-pink-100 bg-[#fff5f8] px-3.5 py-2 text-left text-xs font-semibold text-[#db2767] hover:bg-pink-100/60"
            @click="form.letter.text = 'Happy Valentine\'s Day ngoan xinh yêu.\nThật sự may mắn vì đã gặp được em và được em yêu. Em luôn quan tâm chăm sóc và yêu thương anh.\n14/2 này anh không biết nói gì hơn, chỉ muốn cho em biết rằng trái tim của anh đây đã giành riêng cho mình em.'"
          >
            ▸ ✨ Dùng lời thư mẫu
          </button>

          <div class="mb-3">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Nội dung thư</label>
            <textarea
              v-model="form.letter.text"
              rows="5"
              class="w-full rounded-2xl border border-pink-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#f43f7e]"
            ></textarea>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Chữ ký dưới thư</label>
            <input
              v-model="form.letter.caption"
              type="text"
              class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#f43f7e]"
            >
          </div>
        </section>

        <!-- 5. Màn mở khoá -->
        <section id="sec-v-lock" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">🔐</div>
              <div>
                <h2 class="text-base font-bold text-gray-900">5. Màn mở khoá</h2>
                <p class="text-xs text-gray-500">Người nhận phải nhập đúng mật mã 4 số bạn đặt thì mới mở được món quà.</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold text-emerald-600">{{ form.enablePasscode ? 'Đang có trong quà' : 'Đã tắt' }}</span>
              <input v-model="form.enablePasscode" type="checkbox" class="h-5 w-10 accent-[#f43f7e]">
            </div>
          </div>

          <div class="space-y-3">
            <div>
              <label class="mb-1 block text-xs font-semibold text-gray-700">Mật mã (4 số)</label>
              <input v-model="form.passcode" type="text" maxlength="8" placeholder="VD: 1402" class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#f43f7e]">
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold text-gray-700">Tiêu đề màn khoá</label>
              <input v-model="form.passcodeTitle" type="text" placeholder="VD: Nhập mật khẩu" class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#f43f7e]">
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold text-gray-700">Gợi ý mật mã</label>
              <input v-model="form.passcodeSubtitle" type="text" placeholder="VD: ngày kỷ niệm của tụi mình" class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#f43f7e]">
            </div>
          </div>
        </section>

        <!-- 6. Cài đặt chung -->
        <section id="sec-v-settings" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">⚙️</div>
            <div>
              <h2 class="text-base font-bold text-gray-900">Cài đặt chung</h2>
              <p class="text-xs text-gray-500">Nhạc nền và thông tin website, áp dụng cho cả món quà.</p>
            </div>
          </div>

          <div class="mb-3">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Tiêu đề website</label>
            <input v-model="form.appTitle" type="text" class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#f43f7e]">
          </div>

          <label class="mb-1.5 block text-xs font-semibold text-gray-700">♫ Nhạc nền</label>
          <div class="flex flex-wrap items-center gap-2">
            <select
              v-model="musicPreset"
              class="flex-1 rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#f43f7e]"
              @change="onMusicPresetChange"
            >
              <option value="/valentine/musics/tinhyeugiuamuadong.mp3">Tình yêu giữa mùa đông (Mặc định)</option>
              <option value="/musics/noinaycoanh.mp3">Nơi Này Có Anh</option>
              <option value="/assets/music/bgmucsic.mp3">Nhạc nền nhẹ nhàng</option>
              <option value="custom">Tùy chỉnh / Tải file lên...</option>
            </select>
            <label class="cursor-pointer rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-gray-700 hover:border-[#f43f7e] hover:text-[#f43f7e]">
              📁 Chọn file
              <input type="file" accept="audio/*" class="hidden" @change="handleSingleUpload($event, (url) => { form.bgMusic = url; musicPreset = 'custom'; })">
            </label>
          </div>
        </section>
      </div>

      <!-- Standard Left Studio Cards (for other templates) -->
      <div v-else class="space-y-5">
        <!-- 1. Mẫu & Màu sắc -->
        <section id="sec-general" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">🎨</div>
            <div>
              <h2 class="text-base font-bold text-gray-900">Thông tin &amp; Giao diện mẫu</h2>
              <p class="text-xs text-gray-500">Chọn mẫu quà tặng, tiêu đề và bảo mật mã PIN</p>
            </div>
          </div>

          <div class="mb-4">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Mẫu giao diện</label>
            <select
              v-model="selectedTemplateId"
              class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm font-medium outline-none focus:border-[#f43f7e]"
              @change="applyTemplate(selectedTemplateId)"
            >
              <option v-for="t in templates" :key="t.id" :value="t.id">
                {{ t.name }} ({{ t.category }})
              </option>
            </select>
          </div>

          <div class="mb-4">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Tiêu đề trang web</label>
            <input
              v-model="form.appTitle"
              type="text"
              placeholder="VD: Món Quà Nhỏ"
              class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#f43f7e]"
            >
          </div>

          <div class="flex items-center justify-between border-t border-dashed border-pink-100 pt-3.5 text-sm font-medium">
            <span>Bật mật khẩu (Passcode)</span>
            <input v-model="form.enablePasscode" type="checkbox" class="h-5 w-10 accent-[#9e4b68]">
          </div>

          <div v-if="form.enablePasscode" class="mt-3 grid grid-cols-1 gap-3 rounded-2xl bg-[#fff8fa] p-4 sm:grid-cols-3">
            <div>
              <label class="mb-1 block text-xs font-semibold text-gray-700">Mã PIN</label>
              <input v-model="form.passcode" type="text" maxlength="8" class="w-full rounded-lg border border-pink-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#f43f7e]">
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold text-gray-700">Tiêu đề khóa</label>
              <input v-model="form.passcodeTitle" type="text" class="w-full rounded-lg border border-pink-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#f43f7e]">
            </div>
            <div>
              <label class="mb-1 block text-xs font-semibold text-gray-700">Gợi ý</label>
              <input v-model="form.passcodeSubtitle" type="text" class="w-full rounded-lg border border-pink-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#f43f7e]">
            </div>
          </div>
        </section>

        <!-- 2. Lời chúc ngắn -->
        <section id="sec-wishes" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">💬</div>
              <div>
                <h2 class="text-base font-bold text-gray-900">{{ selectedTemplateId === 'photobouquet' ? 'Màn mưa (Lời chúc)' : 'Lời chúc ngắn' }}</h2>
                <p class="text-xs text-gray-500">{{ form.morphTexts.length }}/20 câu chúc hiển thị bay trong không gian</p>
              </div>
            </div>
            <input v-model="form.enableMorphEffect" type="checkbox" class="h-5 w-10 accent-[#9e4b68]">
          </div>

          <div class="space-y-2.5">
            <div
              v-for="(txt, idx) in form.morphTexts"
              :key="idx"
              class="flex items-center gap-3 rounded-2xl border border-pink-100 bg-white px-3.5 py-2 shadow-2xs"
            >
              <span class="w-6 text-xs font-bold text-gray-400">{{ String(idx + 1).padStart(2, '0') }}</span>
              <input
                v-model="form.morphTexts[idx]"
                type="text"
                maxlength="60"
                :placeholder="`Lời chúc ${idx + 1}`"
                class="flex-1 bg-transparent text-sm text-gray-800 outline-none"
              >
              <span class="text-[11px] text-gray-400">{{ (txt || '').length }}/60</span>
              <button
                type="button"
                class="px-1.5 text-xs font-bold text-gray-400 transition hover:text-[#f43f7e]"
                @click="form.morphTexts.splice(idx, 1)"
              >
                ✕
              </button>
            </div>
          </div>

          <button
            type="button"
            class="mt-3 text-xs font-bold text-[#9e4b68] hover:underline"
            @click="form.morphTexts.push('Lời chúc mới ♡')"
          >
            + Thêm lời chúc
          </button>

          <!-- Separate Rain Photos for Màn mưa (photobouquet) -->
          <div v-if="selectedTemplateId === 'photobouquet'" class="mt-5 border-t border-dashed border-pink-100 pt-4">
            <div class="mb-2.5 flex items-center justify-between">
              <span class="text-xs font-bold text-gray-700">🌧️ Ảnh bay trong màn mưa ({{ form.flyingImages.length }} ảnh)</span>
              <label class="cursor-pointer rounded-xl bg-[#9e4b68] px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#863c56]">
                + Chọn ảnh màn mưa
                <input type="file" accept="image/*" multiple class="hidden" @change="handleFlyingUpload">
              </label>
            </div>
            <div v-if="form.flyingImages.length" class="grid grid-cols-4 gap-2 sm:grid-cols-6">
              <div
                v-for="(url, idx) in form.flyingImages"
                :key="'rain-' + idx"
                class="relative aspect-square overflow-hidden rounded-xl border border-pink-100 bg-[#140814]"
              >
                <img :src="url" alt="" class="h-full w-full object-cover">
                <button
                  type="button"
                  class="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 text-[11px] text-white"
                  @click="form.flyingImages.splice(idx, 1)"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Ảnh & Video kỷ niệm -->
        <section id="sec-media" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">🖼️</div>
              <div>
                <h2 class="text-base font-bold text-gray-900">{{ selectedTemplateId === 'photobouquet' ? 'Ảnh & bó hoa' : 'Ảnh & Video kỷ niệm' }}</h2>
                <p class="text-xs text-gray-500">{{ form.sphereImages.length }} mục · Hỗ trợ JPG, PNG, WebP, MP4, WebM</p>
              </div>
            </div>
            <input v-model="form.enableSphereFlyingImages" type="checkbox" class="h-5 w-10 accent-[#9e4b68]">
          </div>

          <div class="rounded-2xl border-2 border-dashed border-pink-200 bg-[#fff5f8] p-5 text-center">
            <p class="mb-3 text-xs font-semibold text-gray-600">Tải ảnh hoặc video kỷ niệm từ thiết bị</p>
            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <label class="cursor-pointer rounded-xl bg-[#9e4b68] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#863c56]">
                + Chọn ảnh / video
                <input type="file" accept="image/*,video/*" multiple class="hidden" @change="handleSphereUpload">
              </label>
              <input
                v-model="newMediaUrl"
                type="text"
                placeholder="Hoặc dán link ảnh/video..."
                class="w-56 rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#f43f7e]"
              >
              <button
                type="button"
                class="rounded-xl border border-pink-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 hover:border-[#f43f7e] hover:text-[#f43f7e]"
                @click="addSphereUrl"
              >
                + Thêm link
              </button>
            </div>
          </div>

          <div v-if="form.sphereImages.length" class="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            <div
              v-for="(url, idx) in form.sphereImages"
              :key="idx"
              class="relative aspect-square overflow-hidden rounded-xl border border-pink-100 bg-[#140814]"
            >
              <video v-if="isVideoUrl(url)" :src="url" muted loop playsinline class="h-full w-full object-cover"></video>
              <img v-else :src="url" alt="" class="h-full w-full object-cover">
              <span v-if="isVideoUrl(url)" class="absolute bottom-1 left-1 rounded bg-[#f43f7e]/90 px-1.5 py-0.5 text-[10px] font-bold text-white">VIDEO</span>
              <button
                type="button"
                class="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 text-[11px] text-white"
                @click="form.sphereImages.splice(idx, 1)"
              >
                ✕
              </button>
            </div>
          </div>
        </section>

        <!-- 4. Lá thư -->
        <section id="sec-letter" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">💌</div>
              <div>
                <h2 class="text-base font-bold text-gray-900">Lá thư gửi người thương</h2>
                <p class="text-xs text-gray-500">Nội dung tâm tình, ảnh hoặc video đính kèm trong phong bì</p>
              </div>
            </div>
            <input v-model="form.enableLetter" type="checkbox" class="h-5 w-10 accent-[#9e4b68]">
          </div>

          <div class="mb-3">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Nội dung lá thư</label>
            <textarea
              v-model="form.letter.text"
              rows="5"
              placeholder="Viết lời chúc của bạn..."
              class="w-full rounded-2xl border border-pink-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#f43f7e]"
            ></textarea>
          </div>

          <div class="mb-3">
            <label class="mb-1.5 block text-xs font-semibold text-gray-700">Chữ ký / Dòng cuối phong bì</label>
            <input v-model="form.letter.caption" type="text" class="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#f43f7e]">
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="rounded-xl border border-dashed border-pink-200 bg-[#fff5f8] p-3">
              <label class="mb-1.5 block text-xs font-semibold text-gray-700">Ảnh trong thư</label>
              <div class="flex items-center gap-2">
                <label class="cursor-pointer rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:text-[#f43f7e]">
                  📤 Tải ảnh
                  <input type="file" accept="image/*" class="hidden" @change="handleSingleUpload($event, (url) => form.letter.image = url)">
                </label>
                <input v-model="form.letter.image" type="text" placeholder="URL ảnh" class="min-w-0 flex-1 rounded-lg border border-pink-200 bg-white px-2.5 py-1.5 text-xs outline-none">
              </div>
            </div>
            <div class="rounded-xl border border-dashed border-pink-200 bg-[#fff5f8] p-3">
              <label class="mb-1.5 block text-xs font-semibold text-gray-700">Video trong thư (tuỳ chọn)</label>
              <div class="flex items-center gap-2">
                <label class="cursor-pointer rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:text-[#f43f7e]">
                  🎬 Tải video
                  <input type="file" accept="video/*" class="hidden" @change="handleSingleUpload($event, (url) => form.letter.video = url)">
                </label>
                <input v-model="form.letter.video" type="text" placeholder="URL video" class="min-w-0 flex-1 rounded-lg border border-pink-200 bg-white px-2.5 py-1.5 text-xs outline-none">
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Nhạc nền -->
        <section id="sec-music" class="sakura-glass rounded-3xl border border-pink-100 p-6 shadow-sm">
          <div class="mb-4 flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-lg">🎵</div>
            <div>
              <h2 class="text-base font-bold text-gray-900">Nhạc nền</h2>
              <p class="text-xs text-gray-500">Chọn nhạc có sẵn hoặc tải lên file MP3 yêu thích</p>
            </div>
          </div>

          <select
            v-model="musicPreset"
            class="mb-3 w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#f43f7e]"
            @change="onMusicPresetChange"
          >
            <option value="/musics/noinaycoanh.mp3">Nơi Này Có Anh</option>
            <option value="/assets/photobouquet-media/audio-mv9ff9kg-7edf2bd9.mp3">Nhạc Bó Hoa Kỷ Niệm</option>
            <option value="/assets/music/bgmucsic.mp3">Nhạc nền nhẹ nhàng</option>
            <option value="custom">Tùy chỉnh / Tải file lên...</option>
          </select>

          <div class="flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-pink-200 bg-[#fff5f8] p-3">
            <label class="cursor-pointer rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:text-[#f43f7e]">
              🎵 Tải file MP3
              <input type="file" accept="audio/*" class="hidden" @change="handleSingleUpload($event, (url) => { form.bgMusic = url; musicPreset = 'custom'; })">
            </label>
            <input v-model="form.bgMusic" type="text" placeholder="Đường dẫn file nhạc .mp3" class="flex-1 rounded-lg border border-pink-200 bg-white px-3 py-1.5 text-xs outline-none">
          </div>
        </section>
      </div>

      <!-- Right Phone-Framed Live Preview -->
      <aside class="sakura-glass rounded-3xl border border-pink-100 p-4 shadow-lg lg:sticky lg:top-20">
        <div class="mb-3 flex items-center justify-between px-1">
          <span class="flex items-center gap-2 text-xs font-bold text-gray-700">
            <span class="h-2 w-2 rounded-full bg-pink-500"></span>
            Xem trước món quà
          </span>
          <a
            :href="`${currentViewerPath}?preview=1`"
            target="_blank"
            title="Mở toàn màn hình"
            class="flex h-7 w-7 items-center justify-center rounded-lg border border-pink-200 bg-white text-xs text-gray-600 hover:border-[#f43f7e] hover:text-[#f43f7e]"
          >
            ↗
          </a>
        </div>

        <!-- 3-Part Preview Tabs for Bó hoa kỷ niệm -->
        <div v-if="selectedTemplateId === 'photobouquet'" class="mx-auto mb-3 grid max-w-[340px] grid-cols-3 gap-1 rounded-xl bg-[#f3efec] p-1">
          <button
            v-for="tab in previewTabs"
            :key="tab.id"
            type="button"
            class="rounded-lg py-1.5 text-xs font-semibold transition"
            :class="previewStage === tab.id ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-800'"
            @click="setPreviewStage(tab.id)"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- 4-Part Preview Tabs for Viền hoa kỷ niệm (Tạo vườn) -->
        <div v-if="selectedTemplateId === 'silkgarden'" class="mx-auto mb-3 grid max-w-[340px] grid-cols-4 gap-1 rounded-xl bg-[#f3efec] p-1">
          <button
            v-for="tab in gardenTabs"
            :key="tab.id"
            type="button"
            class="rounded-lg py-1.5 text-xs font-semibold transition"
            :class="gardenStage === tab.id ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-800'"
            @click="setGardenStage(tab.id)"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="mx-auto max-w-[340px] overflow-hidden rounded-[34px] border-[7px] border-gray-900 bg-black shadow-2xl">
          <iframe :src="previewSrc" class="block h-[540px] w-full border-0 bg-black"></iframe>
        </div>

        <div class="mt-3 flex items-center justify-between px-2 text-xs text-gray-500">
          <span>Đã cập nhật</span>
          <button
            type="button"
            class="font-bold text-[#9e4b68] hover:underline"
            @click="updatePreview"
          >
            ↻ Cập nhật
          </button>
        </div>
      </aside>
    </main>

    <!-- Share & QR Modal -->
    <div
      v-if="showShareModal"
      class="fixed inset-0 z-[70] flex items-center justify-center bg-gray-900/60 p-5 backdrop-blur-xs"
      @click.self="showShareModal = false"
    >
      <div class="w-full max-w-[460px] rounded-2xl bg-white p-6 text-center shadow-2xl">
        <h3 class="mb-1 text-xl font-extrabold text-gray-900">🎉 Món quà đã sẵn sàng!</h3>
        <p class="mb-4 text-xs text-gray-500">Gửi đường link hoặc mã QR bên dưới cho người thương nhé.</p>

        <div class="mb-4 inline-block rounded-2xl border-2 border-[#fff0f5] bg-white p-3.5">
          <canvas ref="qrCanvas" width="220" height="220"></canvas>
        </div>

        <div class="mb-4 flex gap-2">
          <input :value="shareUrl" readonly type="text" class="flex-1 rounded-xl border border-pink-200 px-3 py-2 text-xs outline-none">
          <button
            type="button"
            class="rounded-xl bg-[#f43f7e] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#db2767]"
            @click="copyShareUrl"
          >
            {{ copied ? 'Đã chép!' : 'Copy' }}
          </button>
        </div>

        <div class="flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            class="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-[#f43f7e] hover:text-[#f43f7e]"
            @click="downloadQR"
          >
            ⬇️ Tải mã QR (.png)
          </button>
          <a
            :href="shareUrl"
            target="_blank"
            class="rounded-xl bg-gradient-to-br from-[#f43f7e] to-[#ec4899] px-4 py-2 text-xs font-bold text-white shadow-md shadow-pink-500/25"
          >
            🎁 Mở quà tặng
          </a>
          <button
            type="button"
            class="rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
            @click="showShareModal = false"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import QRious from 'qrious';
import { DLOVE_TEMPLATES } from '../data/templates';

const route = useRoute();
const templates = DLOVE_TEMPLATES;
const selectedTemplateId = ref(route.query.template || templates[0].id);

const previewTabs = [
  { id: 'bouquet', label: 'Bó hoa' },
  { id: 'rain', label: 'Màn mưa' },
  { id: 'letter', label: 'Lá thư' },
];
const previewStage = ref('bouquet');

function setPreviewStage(stageId) {
  previewStage.value = stageId;
  updatePreview();
}

const gardenTabs = [
  { id: 'intro', label: 'Mở đầu' },
  { id: 'garden', label: 'Khu vườn' },
  { id: 'memories', label: 'Ký ức' },
  { id: 'letter', label: 'Lá thư' },
];
const gardenStage = ref('intro');

function setGardenStage(stageId) {
  gardenStage.value = stageId;
  updatePreview();
}

const musicTab = ref('library');
const gardenTracks = [
  { name: 'Bóng trăng', meta: '1:29 · có sẵn trong thiệp', url: '/assets/silkgarden-media/audio-mv9zw1aw-b2cbd0c4.mp3' },
  { name: 'Nơi Này Có Anh', meta: '3:30 · tình yêu', url: '/musics/noinaycoanh.mp3' },
  { name: 'Nhạc Bó Hoa Kỷ Niệm', meta: '1:13 · nhẹ nhàng', url: '/assets/photobouquet-media/audio-mv9ff9kg-7edf2bd9.mp3' },
  { name: 'Giai điệu dịu êm', meta: '0:55 · thư giãn', url: '/assets/music/bgmucsic.mp3' },
];

const currentTemplateName = computed(() => {
  const tpl = templates.find((t) => t.id === selectedTemplateId.value);
  return (tpl && tpl.name) || 'Tùy chỉnh';
});

const currentViewerPath = computed(() => {
  const tpl = templates.find((t) => t.id === selectedTemplateId.value);
  return (tpl && tpl.viewerPath) || '/viewer.html';
});

const form = reactive({
  appTitle: '',
  recipientName: 'Anh iu ❤️',
  avatar: '/valentine/assets/custom/valentine1-avatar-20260202-172049-ug1u4j.jpg',
  heart: {
    mode: 'days',
    loveStartDate: '2024-02-14',
    customText: "Happy Valentine's Day!",
    loveNameLeft: 'Anh',
    loveNameRight: 'Em',
    heartSideImageLeft: '/valentine/assets/custom/valentine1-heart-heartSideImageLeft-20260202-172049-mq49up.jpg',
    heartSideImageRight: '/valentine/assets/custom/valentine1-heart-heartSideImageRight-20260202-172050-2d7hmt.jpg',
  },
  palette: 'hongdon',
  enablePasscode: false,
  passcode: '',
  passcodeTitle: '',
  passcodeSubtitle: '',
  enableMorphEffect: true,
  morphTexts: [],
  particleImage: '',
  enableSphere: true,
  enableSphereFlyingImages: true,
  sphereImages: [],
  flyingImages: [],
  enableLetter: true,
  letter: { text: '', image: '', video: '', caption: '♥' },
  bgMusic: '/musics/noinaycoanh.mp3',
  bgVolume: 0.55,
});

const musicPreset = ref('/musics/noinaycoanh.mp3');
const newMediaUrl = ref('');
const previewSrc = ref('about:blank');
const publishing = ref(false);
const showShareModal = ref(false);
const shareUrl = ref('');
const copied = ref(false);
const qrCanvas = ref(null);

function applyTemplate(tplId) {
  const tpl = templates.find((t) => t.id === tplId) || templates[0];
  const cfg = JSON.parse(JSON.stringify(tpl.config));
  Object.assign(form, {
    appTitle: cfg.appTitle || '',
    palette: cfg.palette || 'hongdon',
    enablePasscode: !!cfg.enablePasscode,
    passcode: cfg.passcode || '',
    passcodeTitle: cfg.passcodeTitle || '',
    passcodeSubtitle: cfg.passcodeSubtitle || '',
    enableMorphEffect: cfg.enableMorphEffect !== false,
    morphTexts: cfg.morphTexts || [],
    particleImage: cfg.particleImage || '',
    enableSphere: cfg.enableSphere !== false,
    enableSphereFlyingImages: cfg.enableSphereFlyingImages !== false,
    sphereImages: cfg.sphereImages || [],
    flyingImages: cfg.flyingImages || [],
    enableLetter: cfg.enableLetter !== false,
    letter: cfg.letter || { text: '', image: '', video: '', caption: '♥' },
    bgMusic: cfg.bgMusic || '/musics/noinaycoanh.mp3',
    bgVolume: cfg.bgVolume ?? 0.55,
  });
  musicPreset.value =
    ['/musics/noinaycoanh.mp3', '/valentine/musics/tinhyeugiuamuadong.mp3', '/assets/photobouquet-media/audio-mv9ff9kg-7edf2bd9.mp3', '/assets/music/bgmucsic.mp3'].includes(form.bgMusic)
      ? form.bgMusic
      : 'custom';
  updatePreview();
}

function isVideoUrl(url) {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(url || '');
}

function addSphereUrl() {
  const val = newMediaUrl.value.trim();
  if (!val) return;
  form.sphereImages.push(val);
  newMediaUrl.value = '';
}

function onMusicPresetChange() {
  if (musicPreset.value !== 'custom') {
    form.bgMusic = musicPreset.value;
  }
}

async function uploadFile(file) {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: fd,
  }).then((r) => r.json());
  if (!res || !res.success) throw new Error((res && res.message) || 'Upload thất bại');
  return res.url;
}

async function handleSingleUpload(event, setter) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const url = await uploadFile(file);
    setter(url);
  } catch (err) {
    alert(err.message);
  }
  event.target.value = '';
}

async function handleSphereUpload(event) {
  const files = Array.from(event.target.files || []);
  for (const file of files) {
    try {
      const url = await uploadFile(file);
      form.sphereImages.push(url);
    } catch (err) {
      alert(err.message);
    }
  }
  event.target.value = '';
}

async function handleFlyingUpload(event) {
  const files = Array.from(event.target.files || []);
  for (const file of files) {
    try {
      const url = await uploadFile(file);
      form.flyingImages.push(url);
    } catch (err) {
      alert(err.message);
    }
  }
  event.target.value = '';
}

function buildPayload() {
  const tpl = templates.find((t) => t.id === selectedTemplateId.value);
  return {
    ...JSON.parse(JSON.stringify(form)),
    templateId: selectedTemplateId.value,
    templateName: tpl ? tpl.name : 'Tùy chỉnh',
    theme: (tpl && tpl.theme) || 'sakura',
  };
}

function updatePreview() {
  localStorage.setItem('WOMENDAY_CONFIG', JSON.stringify(buildPayload()));
  let stageQ = '';
  if (selectedTemplateId.value === 'photobouquet') stageQ = `&stage=${previewStage.value}`;
  else if (selectedTemplateId.value === 'silkgarden') stageQ = `&stage=${gardenStage.value}`;
  previewSrc.value = `${currentViewerPath.value}?preview=1${stageQ}&t=${Date.now()}`;
}

async function publishGift() {
  publishing.value = true;
  try {
    const res = await fetch('/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildPayload()),
    }).then((r) => r.json());

    if (!res || !res.success) throw new Error((res && res.message) || 'Không thể lưu món quà.');

    shareUrl.value = `${window.location.origin}/${res.url}`;
    showShareModal.value = true;
    await nextTick();
    new QRious({
      element: qrCanvas.value,
      value: shareUrl.value,
      size: 220,
      foreground: '#db2767',
      background: '#ffffff',
      level: 'H',
    });
  } catch (err) {
    alert('Lỗi: ' + err.message);
  } finally {
    publishing.value = false;
  }
}

function copyShareUrl() {
  navigator.clipboard.writeText(shareUrl.value);
  copied.value = true;
  setTimeout(() => { copied.value = false; }, 1800);
}

function downloadQR() {
  const a = document.createElement('a');
  a.download = 'dlove-qr-code.png';
  a.href = qrCanvas.value.toDataURL('image/png');
  a.click();
}

let previewTimer = null;
watch(
  form,
  () => {
    if (previewTimer) clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      updatePreview();
    }, 450);
  },
  { deep: true }
);

onMounted(() => {
  applyTemplate(selectedTemplateId.value);
});
</script>
