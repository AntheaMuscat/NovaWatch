<template>
  <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    <div v-for="n in count" :key="n" class="skeleton-card rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/40">
      <div class="skeleton skeleton-image mb-4 h-[500px] w-full rounded-2xl"></div>
      <div class="skeleton skeleton-title mb-3 h-6 w-4/5 rounded-lg"></div>
      <div class="skeleton skeleton-text mb-2 h-4 w-2/3 rounded-lg"></div>
      <div class="flex gap-2">
        <div class="skeleton skeleton-chip h-8 w-24 rounded-xl"></div>
        <div class="skeleton skeleton-chip h-8 w-16 rounded-xl"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  count: {
    type: Number,
    default: 6 // default to 6 skeleton cards if no count is provided
  }
})
</script>

<style scoped>
.skeleton {
  position: relative;
  overflow: hidden;
  background: linear-gradient(90deg, rgba(71, 85, 105, 0.32) 25%, rgba(148, 163, 184, 0.18) 50%, rgba(71, 85, 105, 0.32) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.35s infinite linear;
}

.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent);
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
</style>
