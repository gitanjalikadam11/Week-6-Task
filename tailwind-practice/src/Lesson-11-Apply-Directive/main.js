import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl">

      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Lesson 11: @apply Directive
      </h1>

      <p class="mb-8 text-slate-600">
        Learn how to create reusable CSS classes using Tailwind's @apply.
      </p>

      <!-- Buttons -->
      <section class="card mb-8">
        <h2 class="mb-5 text-xl font-bold">1. Reusable Buttons</h2>

        <div class="flex flex-wrap gap-4">
          <button class="btn btn-primary">Primary Button</button>
          <button class="btn btn-success">Success Button</button>
          <button class="btn btn-danger">Danger Button</button>
        </div>
      </section>

      <!-- Cards -->
      <section class="mb-8">
        <h2 class="mb-5 text-xl font-bold">2. Reusable Cards</h2>

        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div class="card">
            <h3 class="mb-2 text-xl font-bold text-slate-800">
              Web Development
            </h3>
            <p class="mb-4 text-slate-600">
              Learn modern frontend technologies.
            </p>
            <button class="btn btn-primary">Learn More</button>
          </div>

          <div class="card">
            <h3 class="mb-2 text-xl font-bold text-slate-800">
              Python Programming
            </h3>
            <p class="mb-4 text-slate-600">
              Learn Python and build useful applications.
            </p>
            <button class="btn btn-success">Explore</button>
          </div>
        </div>
      </section>

      <!-- Badges -->
      <section class="card mb-8">
        <h2 class="mb-5 text-xl font-bold">3. Reusable Badges</h2>

        <div class="flex flex-wrap gap-3">
          <span class="badge badge-success">Completed</span>
          <span class="badge badge-warning">In Progress</span>
        </div>
      </section>

      <!-- Input -->
      <section class="card mb-8">
        <h2 class="mb-5 text-xl font-bold">4. Reusable Input</h2>

        <form id="contactForm" class="space-y-4">
          <div>
            <label class="mb-2 block font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              class="input-field"
              required
            />
          </div>

          <div>
            <label class="mb-2 block font-medium">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              class="input-field"
              required
            />
          </div>

          <button type="submit" class="btn btn-primary">
            Submit
          </button>
        </form>
      </section>

      <div class="rounded-xl bg-slate-800 p-6 text-center text-white">
        <h2 class="text-xl font-bold">Lesson 11 Completed!</h2>
        <p class="mt-2 text-slate-300">
          You practiced reusable Tailwind classes with @apply.
        </p>
      </div>

    </div>
  </div>
`;

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Form submitted successfully!");
});