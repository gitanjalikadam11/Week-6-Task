
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 font-body">

    <!-- Navbar -->
    <nav class="bg-white shadow-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <!-- Logo -->
        <a href="#" class="text-2xl font-bold text-brand">
          MyWebsite
        </a>

        <!-- Desktop Links -->
        <div class="hidden items-center gap-8 md:flex">
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Home</a>
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">About</a>
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Services</a>
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Contact</a>
          <a href="#" class="rounded-lg bg-brand px-5 py-2 text-white transition hover:bg-brand-dark">
            Get Started
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button
          id="menu-button"
          class="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <svg id="menu-icon" class="size-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        id="mobile-menu"
        class="grid grid-rows-[0fr] opacity-0 transition-all duration-300 md:hidden"
      >
        <div class="overflow-hidden">
          <div class="flex flex-col gap-4 border-t border-slate-200 px-6 py-4">
            <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Home</a>
            <a href="#" class="font-medium text-slate-600 transition hover:text-brand">About</a>
            <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Services</a>
            <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Contact</a>
            <a href="#" class="rounded-lg bg-brand px-5 py-2 text-center text-white transition hover:bg-brand-dark">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="mx-auto max-w-6xl px-6 py-20 text-center">
      <span class="rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark">
        Responsive Design
      </span>

      <h1 class="mt-6 text-4xl font-bold text-slate-800 md:text-5xl">
        Build Beautiful Websites
      </h1>

      <p class="mx-auto mt-4 max-w-xl text-slate-600">
        Create responsive navigation menus that work smoothly on mobile,
        tablet and desktop screens.
      </p>

      <button class="mt-8 rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark hover:shadow-lg">
        Explore More
      </button>
    </section>

  </main>
`;

const menuButton = document.querySelector("#menu-button");
const mobileMenu = document.querySelector("#mobile-menu");
const menuIcon = document.querySelector("#menu-icon");

function closeMenu() {
  mobileMenu.classList.remove("grid-rows-[1fr]", "opacity-100");
  mobileMenu.classList.add("grid-rows-[0fr]", "opacity-0");

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");

  menuIcon.innerHTML = `
    <path stroke-linecap="round" stroke-linejoin="round"
      stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
  `;
}

menuButton.addEventListener("click", () => {
  const isClosed = mobileMenu.classList.contains("grid-rows-[0fr]");

  if (isClosed) {
    mobileMenu.classList.remove("grid-rows-[0fr]", "opacity-0");
    mobileMenu.classList.add("grid-rows-[1fr]", "opacity-100");

    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation menu");

    menuIcon.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round"
        stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
    `;
  } else {
    closeMenu();
  }
});

// Close menu after clicking a navigation link
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Close mobile menu when switching to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    closeMenu();
  }
});
