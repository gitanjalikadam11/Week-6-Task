import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl">

      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Lesson 9: Cards
      </h1>

      <p class="mb-8 text-slate-600">
        Practice creating different card layouts using Tailwind CSS.
      </p>

      <!-- Basic Card -->
      <section class="mb-10">
        <h2 class="mb-4 text-xl font-bold text-slate-800">1. Basic Card</h2>

        <div class="max-w-sm rounded-xl bg-white p-6 shadow-md">
          <h3 class="mb-2 text-xl font-bold text-slate-800">Card Title</h3>
          <p class="text-slate-600">
            This is a simple card created using Tailwind utility classes.
          </p>
        </div>
      </section>

      <!-- Image Card -->
      <section class="mb-10">
        <h2 class="mb-4 text-xl font-bold text-slate-800">2. Image Card</h2>

        <div class="max-w-sm overflow-hidden rounded-xl bg-white shadow-md">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
            alt="Laptop on a desk"
            class="h-48 w-full object-cover"
          />

          <div class="p-6">
            <h3 class="mb-2 text-xl font-bold text-slate-800">
              Web Development
            </h3>
            <p class="mb-4 text-slate-600">
              Learn HTML, CSS and JavaScript to build modern websites.
            </p>
            <button class="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
              Read More
            </button>
          </div>
        </div>
      </section>

      <!-- Profile Cards -->
      <section class="mb-10">
        <h2 class="mb-4 text-xl font-bold text-slate-800">3. Profile Cards</h2>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div class="rounded-xl bg-white p-6 text-center shadow-md">
            <div class="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-4xl">
              👩‍💻
            </div>
            <h3 class="text-xl font-bold">Sarah</h3>
            <p class="mb-4 text-slate-500">Frontend Developer</p>
            <button class="rounded-lg bg-blue-600 px-5 py-2 text-white">
              View Profile
            </button>
          </div>

          <div class="rounded-xl bg-white p-6 text-center shadow-md">
            <div class="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-100 text-4xl">
              👨‍💻
            </div>
            <h3 class="text-xl font-bold">John</h3>
            <p class="mb-4 text-slate-500">Backend Developer</p>
            <button class="rounded-lg bg-purple-600 px-5 py-2 text-white">
              View Profile
            </button>
          </div>

          <div class="rounded-xl bg-white p-6 text-center shadow-md">
            <div class="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
              👩‍🎨
            </div>
            <h3 class="text-xl font-bold">Emma</h3>
            <p class="mb-4 text-slate-500">UI/UX Designer</p>
            <button class="rounded-lg bg-green-600 px-5 py-2 text-white">
              View Profile
            </button>
          </div>

        </div>
      </section>

      <!-- Product Cards -->
      <section class="mb-10">
        <h2 class="mb-4 text-xl font-bold text-slate-800">4. Product Cards</h2>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div class="overflow-hidden rounded-xl bg-white shadow-md">
            <div class="flex h-40 items-center justify-center bg-blue-100 text-6xl">💻</div>
            <div class="p-5">
              <h3 class="text-lg font-bold">Laptop</h3>
              <p class="my-2 text-sm text-slate-500">Powerful laptop for work.</p>
              <p class="mb-4 text-xl font-bold text-blue-600">₹55,000</p>
              <button class="w-full rounded-lg bg-blue-600 py-2 text-white">Buy Now</button>
            </div>
          </div>

          <div class="overflow-hidden rounded-xl bg-white shadow-md">
            <div class="flex h-40 items-center justify-center bg-pink-100 text-6xl">📱</div>
            <div class="p-5">
              <h3 class="text-lg font-bold">Smartphone</h3>
              <p class="my-2 text-sm text-slate-500">A stylish smartphone.</p>
              <p class="mb-4 text-xl font-bold text-pink-600">₹25,000</p>
              <button class="w-full rounded-lg bg-pink-600 py-2 text-white">Buy Now</button>
            </div>
          </div>

          <div class="overflow-hidden rounded-xl bg-white shadow-md">
            <div class="flex h-40 items-center justify-center bg-green-100 text-6xl">🎧</div>
            <div class="p-5">
              <h3 class="text-lg font-bold">Headphones</h3>
              <p class="my-2 text-sm text-slate-500">Enjoy clear sound.</p>
              <p class="mb-4 text-xl font-bold text-green-600">₹2,500</p>
              <button class="w-full rounded-lg bg-green-600 py-2 text-white">Buy Now</button>
            </div>
          </div>

        </div>
      </section>

      <!-- Horizontal Card -->
      <section class="mb-10">
        <h2 class="mb-4 text-xl font-bold text-slate-800">5. Horizontal Card</h2>

        <div class="flex flex-col overflow-hidden rounded-xl bg-white shadow-md sm:flex-row">
          <div class="flex min-h-48 items-center justify-center bg-purple-100 text-6xl sm:w-1/3">
            🚀
          </div>

          <div class="p-6 sm:w-2/3">
            <h3 class="mb-2 text-xl font-bold">Start Your Journey</h3>
            <p class="mb-4 text-slate-600">
              Improve your skills and build exciting projects with modern web technologies.
            </p>
            <button class="rounded-lg bg-purple-600 px-5 py-2 text-white hover:bg-purple-700">
              Explore Now
            </button>
          </div>
        </div>
      </section>

      <div class="rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="text-xl font-bold">Lesson 9 Completed!</h2>
        <p class="mt-2 text-slate-300">
          You practiced creating different card layouts.
        </p>
      </div>

    </div>
  </div>
`;