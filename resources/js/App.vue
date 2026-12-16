<template>
  <div class="relative min-h-screen overflow-x-clip">
    <!-- Fixed Pink-Toned Cherry Blossom Background -->
    <div class="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#ffe4ef]">
      <img
        src="/assets/images/home/sakura-spring.jpg"
        alt=""
        class="h-full w-full scale-105 object-cover opacity-55"
        style="filter: sepia(0.22) hue-rotate(305deg) saturate(1.55) brightness(1.06);"
      >
      <div
        class="absolute inset-0"
        style="background: linear-gradient(135deg, rgba(255, 226, 238, 0.76) 0%, rgba(255, 200, 222, 0.65) 50%, rgba(255, 240, 246, 0.80) 100%);"
      ></div>
    </div>

    <SakuraPetals />
    <RouterView v-slot="{ Component }">
      <Transition name="fade-slide" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
</template>

<script setup>
import SakuraPetals from './components/SakuraPetals.vue';
</script>

<style>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
