
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-4xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Animations
      </h1>
      <p class="mb-8 text-slate-600">
        Explore different animation utilities in Tailwind CSS.
      </p>

      <!-- Spin -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-semibold">1. Spin</h2>
        <div class="flex items-center gap-4">
          <div class="size-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
          <p class="text-slate-600">Loading...</p>
        </div>
      </section>

      <!-- Ping -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-semibold">2. Ping</h2>
        <div class="flex items-center gap-4">
          <span class="relative flex size-5">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span class="relative inline-flex size-5 rounded-full bg-green-600"></span>
          </span>
          <p class="text-slate-600">New notification</p>
        </div>
      </section>

      <!-- Pulse -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-semibold">3. Pulse</h2>
        <div class="flex items-center gap-4">
          <div class="size-16 animate-pulse rounded-lg bg-purple-500"></div>
          <p class="text-slate-600">Pulsing element</p>
        </div>
      </section>

      <!-- Bounce -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-semibold">4. Bounce</h2>
        <div class="flex items-center gap-4">
          <div class="animate-bounce text-4xl">⬇️</div>
          <p class="text-slate-600">Scroll down</p>
        </div>
      </section>

      <!-- Combined -->
      <section class="rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-semibold">5. Animated Loading Cards</h2>
        <div class="grid gap-4 sm:grid-cols-3">
          <div class="animate-pulse rounded-lg bg-slate-200 p-5">
            <div class="mb-3 h-4 w-2/3 rounded bg-slate-300"></div>
            <div class="h-3 rounded bg-slate-300"></div>
            <div class="mt-2 h-3 w-4/5 rounded bg-slate-300"></div>
          </div>

          <div class="animate-pulse rounded-lg bg-slate-200 p-5">
            <div class="mb-3 h-4 w-2/3 rounded bg-slate-300"></div>
            <div class="h-3 rounded bg-slate-300"></div>
            <div class="mt-2 h-3 w-4/5 rounded bg-slate-300"></div>
          </div>

          <div class="animate-pulse rounded-lg bg-slate-200 p-5">
            <div class="mb-3 h-4 w-2/3 rounded bg-slate-300"></div>
            <div class="h-3 rounded bg-slate-300"></div>
            <div class="mt-2 h-3 w-4/5 rounded bg-slate-300"></div>
          </div>
        </div>
      </section>
    </div>
  </main>
`;
