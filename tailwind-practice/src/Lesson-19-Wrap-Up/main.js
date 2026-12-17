
import "../style.css";

document.querySelector("#app").innerHTML = `
  <div class="min-h-screen bg-slate-100 font-body">

    <!-- Navbar -->
    <nav class="bg-white shadow-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <h1 class="font-display text-2xl font-bold text-brand">
          Tailwind<span class="text-accent">Practice</span>
        </h1>

        <div class="hidden gap-6 font-medium text-slate-600 md:flex">
          <a href="#" class="hover:text-brand">Home</a>
          <a href="#" class="hover:text-brand">About</a>
          <a href="#" class="hover:text-brand">Services</a>
          <a href="#" class="hover:text-brand">Contact</a>
        </div>

        <button class="rounded-lg bg-brand px-4 py-2 text-white transition hover:bg-brand-dark">
          Get Started
        </button>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
      <div>
        <span class="badge badge-success">Final Practice Project</span>

        <h2 class="mt-5 font-display text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Learn Tailwind CSS by Building
        </h2>

        <p class="mt-5 text-lg leading-relaxed text-slate-600">
          Build beautiful, responsive websites faster with utility-first CSS.
          Practice what you have learned and create something amazing.
        </p>

        <div class="mt-8 flex flex-wrap gap-4">
          <button class="btn btn-primary">
            Explore More
          </button>

          <button class="btn border border-slate-300 bg-white text-slate-700 hover:bg-slate-100">
            Learn More
          </button>
        </div>
      </div>

      <div class="rounded-2xl bg-brand-light p-8 shadow-lg">
        <div class="rounded-xl bg-white p-8 text-center">
          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-3xl text-white">
            ✓
          </div>
          <h3 class="mt-5 font-display text-2xl font-bold text-slate-900">
            Practice Completed!
          </h3>
          <p class="mt-3 text-slate-600">
            You have practiced the important Tailwind CSS concepts.
          </p>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="bg-white px-6 py-16">
      <div class="mx-auto max-w-6xl">
        <h2 class="text-center font-display text-3xl font-bold text-slate-900">
          What I Practiced
        </h2>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div class="card transition hover:-translate-y-2 hover:shadow-xl">
            <span class="badge badge-success">01</span>
            <h3 class="mt-4 text-xl font-bold">Utility Classes</h3>
            <p class="mt-2 text-slate-600">
              Colors, spacing, typography, backgrounds and borders.
            </p>
          </div>

          <div class="card transition hover:-translate-y-2 hover:shadow-xl">
            <span class="badge badge-warning">02</span>
            <h3 class="mt-4 text-xl font-bold">Flexbox & Grid</h3>
            <p class="mt-2 text-slate-600">
              Create flexible layouts and responsive grid systems.
            </p>
          </div>

          <div class="card transition hover:-translate-y-2 hover:shadow-xl">
            <span class="badge badge-success">03</span>
            <h3 class="mt-4 text-xl font-bold">Responsive Design</h3>
            <p class="mt-2 text-slate-600">
              Make websites work on mobile, tablet and desktop.
            </p>
          </div>

          <div class="card transition hover:-translate-y-2 hover:shadow-xl">
            <span class="badge badge-warning">04</span>
            <h3 class="mt-4 text-xl font-bold">Components</h3>
            <p class="mt-2 text-slate-600">
              Build reusable buttons, cards, badges and inputs.
            </p>
          </div>

          <div class="card transition hover:-translate-y-2 hover:shadow-xl">
            <span class="badge badge-success">05</span>
            <h3 class="mt-4 text-xl font-bold">Hover Effects</h3>
            <p class="mt-2 text-slate-600">
              Add interactive hover states and smooth transitions.
            </p>
          </div>

          <div class="card transition hover:-translate-y-2 hover:shadow-xl">
            <span class="badge badge-warning">06</span>
            <h3 class="mt-4 text-xl font-bold">Custom Styling</h3>
            <p class="mt-2 text-slate-600">
              Use custom theme values and reusable CSS with @apply.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-900 px-6 py-8 text-center text-white">
      <p class="font-semibold">Tailwind CSS Practice</p>
      <p class="mt-2 text-sm text-slate-400">
        Final lesson – Keep learning and keep building!
      </p>
    </footer>

  </div>
`;
