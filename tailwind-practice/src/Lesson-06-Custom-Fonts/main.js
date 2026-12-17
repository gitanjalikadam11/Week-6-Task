import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl">

      <header class="mb-8 rounded-xl bg-brand p-8 text-white">
        <h1 class="font-display text-3xl font-bold">
          Lesson 6: Custom Fonts
        </h1>
        <p class="mt-3 font-body text-indigo-100">
          Practice using Google Fonts with Tailwind CSS.
        </p>
      </header>

      <!-- Poppins -->
      <section class="mb-6 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          1. Poppins Font
        </h2>

        <p class="font-display text-3xl font-bold text-brand">
          Welcome to Tailwind CSS!
        </p>

        <p class="mt-3 font-display text-lg">
          This paragraph uses the Poppins font family.
        </p>

        <p class="mt-2 text-sm text-slate-500">
          Tailwind class: font-display
        </p>
      </section>

      <!-- Roboto -->
      <section class="mb-6 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          2. Roboto Font
        </h2>

        <p class="font-body text-3xl font-bold text-green-600">
          Learn Web Development
        </p>

        <p class="mt-3 font-body text-lg">
          This paragraph uses the Roboto font family.
        </p>

        <p class="mt-2 text-sm text-slate-500">
          Tailwind class: font-body
        </p>
      </section>

      <!-- Font Weights -->
      <section class="mb-6 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-4 text-xl font-bold text-slate-800">
          3. Different Font Weights
        </h2>

        <p class="font-display font-normal">Normal - 400</p>
        <p class="font-display font-medium">Medium - 500</p>
        <p class="font-display font-semibold">Semibold - 600</p>
        <p class="font-display font-bold">Bold - 700</p>
      </section>

      <!-- Combined Example -->
      <section class="rounded-xl bg-white p-6 shadow">
        <h2 class="font-display text-2xl font-bold text-brand">
          My Website
        </h2>

        <p class="mt-3 font-body leading-7 text-slate-600">
          Custom fonts make websites look more attractive and professional.
          You can define different font families and reuse them throughout
          your project.
        </p>

        <button class="mt-5 rounded-lg bg-brand px-6 py-3 font-display font-semibold text-white hover:bg-brand-dark">
          Get Started
        </button>
      </section>

      <div class="mt-8 rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="font-display text-xl font-bold">
          Lesson 6 Completed!
        </h2>
        <p class="mt-2 font-body text-slate-300">
          You practiced custom Google Fonts.
        </p>
      </div>

    </div>
  </div>
`;