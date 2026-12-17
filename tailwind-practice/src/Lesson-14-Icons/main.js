
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-4xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Icons
      </h1>
      <p class="mb-8 text-slate-600">
        Practice using SVG icons with Tailwind CSS.
      </p>

      <!-- Icon Buttons -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">1. Icons in Buttons</h2>
        <div class="flex flex-wrap gap-4">
          <button class="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white">
            <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Add New
          </button>

          <button class="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-white">
            <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Save
          </button>

          <button class="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-white">
            <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
            Delete
          </button>
        </div>
      </section>

      <!-- Navigation Icons -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">2. Navigation Icons</h2>
        <nav class="flex flex-wrap gap-6 rounded-xl bg-white p-5 shadow">
          <a href="#" class="flex items-center gap-2 text-blue-600">
            <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10.5L12 3l9 7.5V21H3z"/>
            </svg>
            Home
          </a>
          <a href="#" class="flex items-center gap-2 text-slate-600">
            <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8zm10 10v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
            Users
          </a>
          <a href="#" class="flex items-center gap-2 text-slate-600">
            <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h18v18H3zM3 9h18M9 21V9"/>
            </svg>
            Dashboard
          </a>
        </nav>
      </section>

      <!-- Icon Cards -->
      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">3. Icon Cards</h2>
        <div class="grid gap-4 sm:grid-cols-3">
          <div class="rounded-xl bg-white p-6 shadow">
            <div class="mb-3 flex size-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <svg class="size-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-2.2 0-4 1.3-4 3s1.8 3 4 3 4 1.3 4 3-1.8 3-4 3m0-12V5m0 15v-3"/>
              </svg>
            </div>
            <h3 class="font-semibold">Payments</h3>
            <p class="mt-1 text-sm text-slate-500">Manage your payments.</p>
          </div>

          <div class="rounded-xl bg-white p-6 shadow">
            <div class="mb-3 flex size-12 items-center justify-center rounded-lg bg-green-100 text-green-600">
              <svg class="size-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H2v-2a4 4 0 015-3.87M16 7a4 4 0 11-8 0 4 4 0 018 0zm5 4a3 3 0 10-3-3"/>
              </svg>
            </div>
            <h3 class="font-semibold">Customers</h3>
            <p class="mt-1 text-sm text-slate-500">View your customers.</p>
          </div>

          <div class="rounded-xl bg-white p-6 shadow">
            <div class="mb-3 flex size-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
              <svg class="size-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v18h18M7 14l4-4 4 4 6-7"/>
              </svg>
            </div>
            <h3 class="font-semibold">Analytics</h3>
            <p class="mt-1 text-sm text-slate-500">Check your reports.</p>
          </div>
        </div>
      </section>

      <!-- Icon Sizes -->
      <section>
        <h2 class="mb-4 text-xl font-semibold">4. Icon Sizes</h2>
        <div class="flex items-center gap-6 rounded-xl bg-white p-6 text-blue-600">
          <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m-7-7h14"/>
          </svg>
          <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m-7-7h14"/>
          </svg>
          <svg class="size-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m-7-7h14"/>
          </svg>
        </div>
      </section>
    </div>
  </main>
`;
