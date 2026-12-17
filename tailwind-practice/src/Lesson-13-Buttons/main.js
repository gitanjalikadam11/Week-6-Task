
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-4xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Buttons
      </h1>
      <p class="mb-8 text-slate-600">
        Practice button colors, sizes, shapes and styles.
      </p>

      <!-- Button Colors -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">1. Button Colors</h2>
        <div class="flex flex-wrap gap-4">
          <button class="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white">Primary</button>
          <button class="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white">Success</button>
          <button class="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white">Danger</button>
          <button class="rounded-lg bg-yellow-400 px-5 py-3 font-semibold text-slate-900">Warning</button>
          <button class="rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white">Dark</button>
        </div>
      </section>

      <!-- Button Sizes -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">2. Button Sizes</h2>
        <div class="flex flex-wrap items-center gap-4">
          <button class="rounded bg-indigo-600 px-3 py-1 text-sm text-white">Small</button>
          <button class="rounded-lg bg-indigo-600 px-5 py-3 text-white">Medium</button>
          <button class="rounded-xl bg-indigo-600 px-8 py-4 text-lg text-white">Large</button>
        </div>
      </section>

      <!-- Button Shapes -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">3. Button Shapes</h2>
        <div class="flex flex-wrap gap-4">
          <button class="rounded-none bg-purple-600 px-5 py-3 text-white">Square</button>
          <button class="rounded-lg bg-purple-600 px-5 py-3 text-white">Rounded</button>
          <button class="rounded-full bg-purple-600 px-5 py-3 text-white">Pill Button</button>
        </div>
      </section>

      <!-- Outline Buttons -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">4. Outline Buttons</h2>
        <div class="flex flex-wrap gap-4">
          <button class="rounded-lg border-2 border-blue-600 px-5 py-3 font-semibold text-blue-600">Blue Outline</button>
          <button class="rounded-lg border-2 border-green-600 px-5 py-3 font-semibold text-green-600">Green Outline</button>
          <button class="rounded-lg border-2 border-red-600 px-5 py-3 font-semibold text-red-600">Red Outline</button>
        </div>
      </section>

      <!-- Hover Effects -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">5. Hover Effects</h2>
        <div class="flex flex-wrap gap-4">
          <button class="rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-800">Hover Color</button>
          <button class="rounded-lg bg-green-600 px-5 py-3 text-white transition hover:scale-105">Hover Scale</button>
          <button class="rounded-lg bg-purple-600 px-5 py-3 text-white transition hover:shadow-xl">Hover Shadow</button>
        </div>
      </section>

      <!-- Disabled Button -->
      <section>
        <h2 class="mb-4 text-xl font-semibold">6. Disabled Button</h2>
        <button disabled class="cursor-not-allowed rounded-lg bg-slate-400 px-5 py-3 text-white opacity-60">
          Disabled
        </button>
      </section>
    </div>
  </main>
`;
