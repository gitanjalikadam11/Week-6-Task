
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-5xl">

      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Hover Effects
      </h1>
      <p class="mb-8 text-slate-600">
        Move your mouse over each element to see the hover effects.
      </p>

      <!-- 1. Background Color -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">1. Background Color</h2>
        <div class="flex flex-wrap gap-4">
          <button class="rounded-lg bg-blue-500 px-5 py-3 text-white hover:bg-blue-700">
            Blue
          </button>
          <button class="rounded-lg bg-green-500 px-5 py-3 text-white hover:bg-green-700">
            Green
          </button>
          <button class="rounded-lg bg-red-500 px-5 py-3 text-white hover:bg-red-700">
            Red
          </button>
        </div>
      </section>

      <!-- 2. Text Color -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">2. Text Color</h2>
        <div class="flex flex-wrap gap-6">
          <a href="#" class="font-semibold text-slate-600 hover:text-blue-600">Home</a>
          <a href="#" class="font-semibold text-slate-600 hover:text-green-600">About</a>
          <a href="#" class="font-semibold text-slate-600 hover:text-purple-600">Contact</a>
        </div>
      </section>

      <!-- 3. Scale -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">3. Scale</h2>
        <div class="flex flex-wrap gap-6">
          <div class="rounded-lg bg-purple-500 p-8 text-white hover:scale-110">
            Scale 110%
          </div>
          <div class="rounded-lg bg-pink-500 p-8 text-white hover:scale-125">
            Scale 125%
          </div>
        </div>
      </section>

      <!-- 4. Shadow -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">4. Shadow</h2>
        <div class="flex flex-wrap gap-6">
          <div class="rounded-lg bg-white p-8 shadow hover:shadow-lg">
            Large Shadow
          </div>
          <div class="rounded-lg bg-white p-8 shadow hover:shadow-2xl">
            Extra Large Shadow
          </div>
        </div>
      </section>

      <!-- 5. Rotation -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">5. Rotation</h2>
        <div class="flex flex-wrap gap-6">
          <div class="rounded-lg bg-orange-500 p-8 text-white hover:rotate-6">
            Rotate 6°
          </div>
          <div class="rounded-lg bg-teal-500 p-8 text-white hover:-rotate-6">
            Rotate -6°
          </div>
        </div>
      </section>

      <!-- 6. Translate -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">6. Translate</h2>
        <div class="flex flex-wrap gap-6">
          <div class="rounded-lg bg-indigo-500 p-8 text-white hover:-translate-y-2">
            Move Up
          </div>
          <div class="rounded-lg bg-cyan-600 p-8 text-white hover:translate-x-3">
            Move Right
          </div>
        </div>
      </section>

      <!-- 7. Border -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">7. Border Color</h2>
        <button class="rounded-lg border-2 border-slate-300 px-6 py-3 hover:border-blue-600 hover:text-blue-600">
          Hover Border
        </button>
      </section>

      <!-- 8. Opacity -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">8. Opacity</h2>
        <div class="flex flex-wrap gap-6">
          <div class="rounded-lg bg-blue-600 p-8 text-white hover:opacity-50">
            Opacity 50%
          </div>
          <div class="rounded-lg bg-green-600 p-8 text-white hover:opacity-75">
            Opacity 75%
          </div>
        </div>
      </section>

      <!-- 9. Combined Hover -->
      <section class="rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-semibold">9. Combined Hover Effect</h2>

        <div class="max-w-sm rounded-xl border border-slate-200 p-6 shadow transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-blue-400 hover:shadow-xl">
          <h3 class="text-xl font-bold text-slate-800">Product Card</h3>
          <p class="mt-2 text-slate-600">
            This card combines multiple hover effects.
          </p>
          <button class="mt-4 rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-800">
            View Product
          </button>
        </div>
      </section>

    </div>
  </main>
`;
