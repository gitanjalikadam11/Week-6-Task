
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-4xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Transitions
      </h1>
      <p class="mb-8 text-slate-600">
        Move your mouse over the elements to see the effects.
      </p>

      <!-- Background Transition -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">1. Background Color</h2>
        <button class="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors duration-300 hover:bg-purple-600">
          Hover Me
        </button>
      </section>

      <!-- Scale Transition -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">2. Scale Effect</h2>
        <div class="inline-block rounded-xl bg-green-500 p-8 text-white transition-transform duration-300 hover:scale-110">
          Hover to Scale
        </div>
      </section>

      <!-- Shadow Transition -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">3. Shadow Effect</h2>
        <div class="inline-block rounded-xl bg-white p-8 shadow transition-shadow duration-300 hover:shadow-2xl">
          Hover to Increase Shadow
        </div>
      </section>

      <!-- Rotation -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">4. Rotation Effect</h2>
        <div class="inline-block rounded-xl bg-orange-500 p-8 text-white transition-transform duration-500 hover:rotate-6">
          Hover to Rotate
        </div>
      </section>

      <!-- Translate -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">5. Move Effect</h2>
        <div class="inline-block rounded-xl bg-pink-500 p-8 text-white transition-transform duration-300 hover:-translate-y-3">
          Hover to Move Up
        </div>
      </section>

      <!-- Combined Effects -->
      <section>
        <h2 class="mb-4 text-xl font-semibold">6. Combined Effects</h2>
        <div class="max-w-sm rounded-xl bg-white p-6 shadow transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-xl">
          <h3 class="text-xl font-bold text-slate-800">Beautiful Card</h3>
          <p class="mt-2 text-slate-600">
            This card combines movement, scaling and shadow effects.
          </p>
          <button class="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-white transition-colors duration-300 hover:bg-indigo-800">
            Learn More
          </button>
        </div>
      </section>
    </div>
  </main>
`;
