import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl">

      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Lesson 10: Badges
      </h1>

      <p class="mb-8 text-slate-600">
        Practice creating badges using Tailwind CSS.
      </p>

      <!-- Basic Badges -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-bold">1. Basic Badges</h2>

        <div class="flex flex-wrap gap-3">
          <span class="rounded bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
            Primary
          </span>

          <span class="rounded bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
            Success
          </span>

          <span class="rounded bg-red-100 px-3 py-1 text-sm font-medium text-red-800">
            Danger
          </span>

          <span class="rounded bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">
            Warning
          </span>

          <span class="rounded bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800">
            Info
          </span>
        </div>
      </section>

      <!-- Rounded Badges -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-bold">2. Rounded Badges</h2>

        <div class="flex flex-wrap gap-3">
          <span class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            New
          </span>

          <span class="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white">
            Active
          </span>

          <span class="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
            Popular
          </span>

          <span class="rounded-full bg-pink-600 px-4 py-2 text-sm font-semibold text-white">
            Featured
          </span>
        </div>
      </section>

      <!-- Badges with Borders -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-bold">3. Outline Badges</h2>

        <div class="flex flex-wrap gap-3">
          <span class="rounded-full border border-blue-600 px-4 py-2 text-sm text-blue-600">
            Blue
          </span>

          <span class="rounded-full border border-green-600 px-4 py-2 text-sm text-green-600">
            Green
          </span>

          <span class="rounded-full border border-red-600 px-4 py-2 text-sm text-red-600">
            Red
          </span>

          <span class="rounded-full border border-purple-600 px-4 py-2 text-sm text-purple-600">
            Purple
          </span>
        </div>
      </section>

      <!-- Notification Badges -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-bold">4. Notification Badges</h2>

        <div class="flex flex-wrap gap-8">
          <div class="relative">
            <button class="rounded-lg bg-slate-800 px-5 py-3 text-white">
              Messages
            </button>
            <span class="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
              5
            </span>
          </div>

          <div class="relative">
            <button class="rounded-lg bg-blue-600 px-5 py-3 text-white">
              Notifications
            </button>
            <span class="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-slate-900">
              9
            </span>
          </div>
        </div>
      </section>

      <!-- Status Badges -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-bold">5. Status Badges</h2>

        <div class="space-y-4">
          <div class="flex items-center justify-between rounded-lg border p-4">
            <span class="font-medium">Project One</span>
            <span class="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
              Completed
            </span>
          </div>

          <div class="flex items-center justify-between rounded-lg border p-4">
            <span class="font-medium">Project Two</span>
            <span class="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-700">
              In Progress
            </span>
          </div>

          <div class="flex items-center justify-between rounded-lg border p-4">
            <span class="font-medium">Project Three</span>
            <span class="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
              Pending
            </span>
          </div>
        </div>
      </section>

      <!-- Product Badge -->
      <section class="mb-8 rounded-xl bg-white p-6 shadow">
        <h2 class="mb-5 text-xl font-bold">6. Product Badge</h2>

        <div class="relative max-w-xs overflow-hidden rounded-xl border bg-white shadow">
          <span class="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
            SALE 30%
          </span>

          <div class="flex h-40 items-center justify-center bg-slate-100 text-6xl">
            👟
          </div>

          <div class="p-5">
            <h3 class="text-lg font-bold">Running Shoes</h3>
            <p class="mt-2 text-slate-500">Comfortable everyday shoes.</p>
            <p class="mt-3 font-bold text-blue-600">₹2,499</p>
          </div>
        </div>
      </section>

      <div class="rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="text-xl font-bold">Lesson 10 Completed!</h2>
        <p class="mt-2 text-slate-300">
          You practiced different badge styles and status indicators.
        </p>
      </div>

    </div>
  </div>
`;