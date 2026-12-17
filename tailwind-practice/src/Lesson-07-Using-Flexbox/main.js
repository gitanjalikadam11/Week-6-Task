import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl">

      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Lesson 7: Using Flexbox
      </h1>

      <p class="mb-8 text-slate-600">
        Practice arranging elements using Tailwind Flexbox utilities.
      </p>

      <!-- Display Flex -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold">1. Display Flex</h2>

        <div class="flex gap-4 rounded-lg bg-slate-100 p-4">
          <div class="rounded bg-blue-500 p-5 text-white">Item 1</div>
          <div class="rounded bg-purple-500 p-5 text-white">Item 2</div>
          <div class="rounded bg-green-500 p-5 text-white">Item 3</div>
        </div>

        <p class="mt-3 text-sm text-slate-500">flex gap-4</p>
      </section>

      <!-- Flex Direction -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold">2. Flex Direction</h2>

        <p class="mb-2 font-semibold">flex-row</p>
        <div class="mb-5 flex flex-row gap-3 rounded-lg bg-slate-100 p-4">
          <div class="rounded bg-blue-500 p-4 text-white">One</div>
          <div class="rounded bg-blue-500 p-4 text-white">Two</div>
          <div class="rounded bg-blue-500 p-4 text-white">Three</div>
        </div>

        <p class="mb-2 font-semibold">flex-col</p>
        <div class="flex flex-col gap-3 rounded-lg bg-slate-100 p-4">
          <div class="rounded bg-purple-500 p-4 text-white">One</div>
          <div class="rounded bg-purple-500 p-4 text-white">Two</div>
          <div class="rounded bg-purple-500 p-4 text-white">Three</div>
        </div>
      </section>

      <!-- Justify Content -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold">3. Justify Content</h2>

        <p class="mb-2 font-semibold">justify-start</p>
        <div class="mb-4 flex justify-start gap-3 rounded bg-slate-100 p-3">
          <div class="rounded bg-orange-500 p-3 text-white">A</div>
          <div class="rounded bg-orange-500 p-3 text-white">B</div>
        </div>

        <p class="mb-2 font-semibold">justify-center</p>
        <div class="mb-4 flex justify-center gap-3 rounded bg-slate-100 p-3">
          <div class="rounded bg-green-500 p-3 text-white">A</div>
          <div class="rounded bg-green-500 p-3 text-white">B</div>
        </div>

        <p class="mb-2 font-semibold">justify-between</p>
        <div class="flex justify-between rounded bg-slate-100 p-3">
          <div class="rounded bg-purple-500 p-3 text-white">A</div>
          <div class="rounded bg-purple-500 p-3 text-white">B</div>
        </div>
      </section>

      <!-- Align Items -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold">4. Align Items</h2>

        <div class="flex h-40 items-center justify-center gap-4 rounded-lg bg-slate-100">
          <div class="rounded bg-blue-500 p-4 text-white">Item 1</div>
          <div class="rounded bg-purple-500 p-8 text-white">Item 2</div>
          <div class="rounded bg-green-500 p-4 text-white">Item 3</div>
        </div>

        <p class="mt-3 text-sm text-slate-500">
          items-center justify-center
        </p>
      </section>

      <!-- Flex Wrap -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold">5. Flex Wrap</h2>

        <div class="flex flex-wrap gap-3 rounded-lg bg-slate-100 p-4">
          ${Array.from({ length: 12 }, (_, i) =>
            `<div class="rounded bg-pink-500 px-6 py-4 text-white">Item ${i + 1}</div>`
          ).join("")}
        </div>

        <p class="mt-3 text-sm text-slate-500">flex flex-wrap gap-3</p>
      </section>

      <!-- Navigation Example -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold">6. Flexbox Navigation</h2>

        <nav class="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-800 p-5 text-white">
          <h3 class="text-xl font-bold">MyWebsite</h3>

          <div class="flex flex-wrap gap-5 text-sm">
            <a href="#" class="hover:text-yellow-300">Home</a>
            <a href="#" class="hover:text-yellow-300">About</a>
            <a href="#" class="hover:text-yellow-300">Services</a>
            <a href="#" class="hover:text-yellow-300">Contact</a>
          </div>
        </nav>
      </section>

      <div class="rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="text-xl font-bold">Lesson 7 Completed!</h2>
        <p class="mt-2 text-slate-300">
          You practiced Tailwind Flexbox utilities.
        </p>
      </div>

    </div>
  </div>
`;