<template>
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/80 shadow-2xl shadow-slate-950/50">
      <div class="grid gap-8 bg-slate-950/70 px-6 py-10 backdrop-blur-sm lg:grid-cols-12 lg:px-10 lg:py-14">
        <div class="lg:col-span-7 space-y-5">
          <div class="skeleton h-6 w-56 rounded-full"></div>
          <div class="space-y-3">
            <div class="skeleton h-12 w-11/12 rounded-2xl"></div>
            <div class="skeleton h-12 w-10/12 rounded-2xl"></div>
          </div>
          <div class="skeleton h-6 w-4/5 rounded-2xl"></div>

          <div class="mt-8 flex flex-wrap gap-3">
            <div class="skeleton h-11 w-36 rounded-xl"></div>
            <div class="skeleton h-11 w-40 rounded-xl"></div>
          </div>

          <div class="mt-10 grid gap-4 sm:grid-cols-3">
            <div v-for="n in 3" :key="n" class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div class="skeleton mb-3 h-3 w-20 rounded-full"></div>
              <div class="skeleton mb-2 h-7 w-24 rounded-xl"></div>
              <div class="skeleton h-4 w-full rounded-xl"></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="rounded-[1.75rem] border border-slate-800 bg-slate-950/60 p-5 shadow-xl shadow-slate-950/40">
            <div class="flex items-center justify-between gap-3">
              <div class="space-y-2">
                <div class="skeleton h-3 w-28 rounded-full"></div>
                <div class="skeleton h-7 w-44 rounded-xl"></div>
              </div>
              <div class="skeleton h-8 w-16 rounded-full"></div>
            </div>

            <div class="mt-5 space-y-4">
              <div v-for="n in 3" :key="n" class="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-3">
                <div class="skeleton h-20 w-14 rounded-xl"></div>
                <div class="min-w-0 flex-1 space-y-2">
                  <div class="skeleton h-4 w-3/5 rounded-full"></div>
                  <div class="skeleton h-3 w-2/3 rounded-full"></div>
                </div>
                <div class="skeleton h-9 w-16 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-2">
      <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40">
        <div class="flex items-center justify-between">
          <div class="skeleton h-7 w-40 rounded-xl"></div>
          <div class="skeleton h-5 w-16 rounded-full"></div>
        </div>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <div v-for="n in 4" :key="n" class="rounded-2xl border border-slate-800 bg-slate-950/60 p-2">
            <div class="skeleton aspect-square w-full rounded-xl"></div>
            <div class="skeleton mt-2 h-4 w-4/5 rounded-full"></div>
            <div class="skeleton mt-2 h-3 w-1/2 rounded-full"></div>
          </div>
        </div>
      </div>

      <div class="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40">
        <div class="flex items-center justify-between">
          <div class="skeleton h-7 w-44 rounded-xl"></div>
          <div class="skeleton h-5 w-16 rounded-full"></div>
        </div>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <div v-for="n in 4" :key="n" class="rounded-2xl border border-slate-800 bg-slate-950/60 p-2">
            <div class="skeleton aspect-square w-full rounded-xl"></div>
            <div class="skeleton mt-2 h-4 w-4/5 rounded-full"></div>
            <div class="skeleton mt-2 h-3 w-1/2 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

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
