
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-6xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Grid
      </h1>
      <p class="mb-8 text-slate-600">
        Practice grid columns, rows, gaps and responsive layouts.
      </p>

      <!-- Two Columns -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">1. Two Columns</h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="rounded-lg bg-blue-500 p-8 text-center text-white">Box 1</div>
          <div class="rounded-lg bg-blue-600 p-8 text-center text-white">Box 2</div>
        </div>
      </section>

      <!-- Three Columns -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">2. Three Columns</h2>
        <div class="grid grid-cols-3 gap-4">
          <div class="rounded-lg bg-green-500 p-8 text-center text-white">Box 1</div>
          <div class="rounded-lg bg-green-600 p-8 text-center text-white">Box 2</div>
          <div class="rounded-lg bg-green-700 p-8 text-center text-white">Box 3</div>
        </div>
      </section>

      <!-- Different Gaps -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">3. Grid Gap</h2>
        <div class="grid grid-cols-3 gap-8">
          ${[1, 2, 3, 4, 5, 6].map(number => `
            <div class="rounded-lg bg-purple-500 p-6 text-center text-white">
              Box ${number}
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Responsive Grid -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">4. Responsive Grid</h2>
        <p class="mb-3 text-sm text-slate-600">
          1 column on mobile, 2 on medium screens, 4 on large screens.
        </p>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${[1, 2, 3, 4].map(number => `
            <div class="rounded-lg bg-orange-500 p-8 text-center font-semibold text-white">
              Item ${number}
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Grid with Different Sizes -->
      <section>
        <h2 class="mb-4 text-xl font-semibold">5. Different Column Sizes</h2>
        <div class="grid grid-cols-3 gap-4">
          <div class="col-span-2 rounded-lg bg-pink-500 p-8 text-center text-white">
            Takes 2 Columns
          </div>
          <div class="rounded-lg bg-pink-600 p-8 text-center text-white">
            Takes 1 Column
          </div>
          <div class="col-span-3 rounded-lg bg-indigo-500 p-8 text-center text-white">
            Takes 3 Columns
          </div>
        </div>
      </section>
    </div>
  </main>
`;
