import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-4 sm:p-6">
    <div class="mx-auto max-w-5xl">

      <h1 class="mb-2 text-2xl font-bold text-slate-800 sm:text-3xl">
        Lesson 8: Responsive Classes
      </h1>

      <p class="mb-8 text-sm text-slate-600 sm:text-base">
        Learn how to make websites responsive on mobile, tablet and desktop.
      </p>

      <!-- Responsive Text -->
      <section class="mb-8 rounded-xl bg-white p-5 shadow sm:p-6">
        <h2 class="mb-4 text-xl font-bold">1. Responsive Text</h2>

        <p class="text-lg font-semibold text-blue-600 sm:text-2xl lg:text-4xl">
          Responsive Typography
        </p>

        <p class="mt-3 text-sm text-slate-500">
          text-lg sm:text-2xl lg:text-4xl
        </p>
      </section>

      <!-- Responsive Grid -->
      <section class="mb-8 rounded-xl bg-white p-5 shadow sm:p-6">
        <h2 class="mb-4 text-xl font-bold">2. Responsive Grid</h2>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div class="rounded-lg bg-blue-500 p-8 text-center text-white">Card 1</div>
          <div class="rounded-lg bg-purple-500 p-8 text-center text-white">Card 2</div>
          <div class="rounded-lg bg-green-500 p-8 text-center text-white">Card 3</div>
          <div class="rounded-lg bg-orange-500 p-8 text-center text-white">Card 4</div>
          <div class="rounded-lg bg-pink-500 p-8 text-center text-white">Card 5</div>
          <div class="rounded-lg bg-indigo-500 p-8 text-center text-white">Card 6</div>
        </div>

        <p class="mt-3 text-sm text-slate-500">
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
        </p>
      </section>

      <!-- Responsive Flexbox -->
      <section class="mb-8 rounded-xl bg-white p-5 shadow sm:p-6">
        <h2 class="mb-4 text-xl font-bold">3. Responsive Flexbox</h2>

        <div class="flex flex-col gap-4 sm:flex-row">
          <div class="flex-1 rounded-lg bg-blue-500 p-6 text-center text-white">
            First Column
          </div>
          <div class="flex-1 rounded-lg bg-purple-500 p-6 text-center text-white">
            Second Column
          </div>
          <div class="flex-1 rounded-lg bg-green-500 p-6 text-center text-white">
            Third Column
          </div>
        </div>

        <p class="mt-3 text-sm text-slate-500">
          flex-col sm:flex-row
        </p>
      </section>

      <!-- Responsive Visibility -->
      <section class="mb-8 rounded-xl bg-white p-5 shadow sm:p-6">
        <h2 class="mb-4 text-xl font-bold">4. Responsive Visibility</h2>

        <div class="rounded-lg bg-blue-100 p-4 text-blue-800 sm:hidden">
          Visible only on mobile screens
        </div>

        <div class="hidden rounded-lg bg-green-100 p-4 text-green-800 sm:block">
          Visible on tablet and desktop screens
        </div>

        <p class="mt-3 text-sm text-slate-500">
          sm:hidden and hidden sm:block
        </p>
      </section>

      <!-- Responsive Navigation -->
      <section class="mb-8 rounded-xl bg-white p-5 shadow sm:p-6">
        <h2 class="mb-4 text-xl font-bold">5. Responsive Navigation</h2>

        <nav class="flex flex-col gap-4 rounded-lg bg-slate-800 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <h3 class="text-xl font-bold">MyWebsite</h3>

          <div class="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <a href="#" class="hover:text-yellow-300">Home</a>
            <a href="#" class="hover:text-yellow-300">About</a>
            <a href="#" class="hover:text-yellow-300">Services</a>
            <a href="#" class="hover:text-yellow-300">Contact</a>
          </div>
        </nav>
      </section>

      <!-- Responsive Image -->
      <section class="mb-8 rounded-xl bg-white p-5 shadow sm:p-6">
        <h2 class="mb-4 text-xl font-bold">6. Responsive Image</h2>

        <div class="overflow-hidden rounded-lg">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
            alt="Modern office workspace"
            class="h-48 w-full object-cover sm:h-64 lg:h-80"
          />
        </div>
      </section>

      <div class="rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="text-xl font-bold">Lesson 8 Completed!</h2>
        <p class="mt-2 text-slate-300">
          You practiced responsive Tailwind classes.
        </p>
      </div>

    </div>
  </div>
`;