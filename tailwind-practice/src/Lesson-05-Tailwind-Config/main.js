import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl">

      <header class="mb-8 rounded-2xl bg-brand px-8 py-10 text-white">
        <h1 class="mb-3 text-3xl font-bold">
          Lesson 5: Tailwind Config
        </h1>
        <p class="text-indigo-100">
          Customize your Tailwind theme with your own design values.
        </p>
      </header>

      <!-- Custom Colors -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          1. Custom Colors
        </h2>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div class="rounded-lg bg-brand p-6 text-center text-white">
            Brand Color
            <p class="mt-2 text-sm">bg-brand</p>
          </div>

          <div class="rounded-lg bg-brand-light p-6 text-center text-brand-dark">
            Brand Light
            <p class="mt-2 text-sm">bg-brand-light</p>
          </div>

          <div class="rounded-lg bg-brand-dark p-6 text-center text-white">
            Brand Dark
            <p class="mt-2 text-sm">bg-brand-dark</p>
          </div>
        </div>
      </section>

      <!-- Accent Color -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          2. Accent Color
        </h2>

        <div class="rounded-lg bg-accent p-6 text-center font-bold text-white">
          Custom Accent Color
          <p class="mt-2 text-sm font-normal">bg-accent</p>
        </div>
      </section>

      <!-- Custom Font -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          3. Custom Font
        </h2>

        <p class="font-display text-3xl text-brand">
          Welcome to Tailwind CSS!
        </p>

        <p class="mt-2 text-sm text-slate-500">
          Using font-display
        </p>
      </section>

      <!-- Custom Button -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          4. Custom Theme Button
        </h2>

        <button class="rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark">
          Get Started
        </button>
      </section>

      <!-- Custom Card -->
      <section class="rounded-xl border-2 border-brand-light bg-white p-6 shadow">
        <h2 class="mb-3 text-2xl font-bold text-brand">
          My Custom Theme Card
        </h2>

        <p class="mb-5 text-slate-600">
          This card uses custom colors and fonts defined in style.css.
        </p>

        <button class="rounded-lg bg-accent px-5 py-2 font-medium text-white hover:opacity-90">
          Explore More
        </button>
      </section>

      <div class="mt-8 rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="text-xl font-bold">
          Lesson 5 Completed!
        </h2>
        <p class="mt-2 text-slate-300">
          You learned how to customize your Tailwind theme.
        </p>
      </div>

    </div>
  </div>
`;