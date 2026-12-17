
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

        <!-- Desktop Navigation -->
        <div class="hidden items-center gap-8 md:flex">
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Home</a>
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">About</a>
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Services</a>
          <a href="#" class="font-medium text-slate-600 transition hover:text-brand">Contact</a>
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

      <!-- Mobile Navigation -->
      <div id="mobile-menu" class="hidden border-t border-slate-200 px-6 py-4 md:hidden">
        <div class="flex flex-col gap-4">
          <a href="#" class="font-medium text-slate-600 hover:text-brand">Home</a>
          <a href="#" class="font-medium text-slate-600 hover:text-brand">About</a>
          <a href="#" class="font-medium text-slate-600 hover:text-brand">Services</a>
          <a href="#" class="font-medium text-slate-600 hover:text-brand">Contact</a>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <section class="mx-auto max-w-6xl px-6 py-16 text-center">
      <h1 class="mb-4 text-4xl font-bold text-slate-800">
        Responsive Navigation
      </h1>
      <p class="text-lg text-slate-600">
        Resize your browser to see the navigation change.
      </p>
      <div class="mt-8 rounded-xl bg-white p-8 shadow">
        <p class="text-slate-700">
          On desktop, navigation links appear horizontally.
          On mobile, click the menu button to show the links.
        </p>
      </div>
    </section>

  </main>
`;

const menuButton = document.querySelector("#menu-button");
const mobileMenu = document.querySelector("#mobile-menu");
const menuIcon = document.querySelector("#menu-icon");

menuButton.addEventListener("click", () => {
  const isOpening = mobileMenu.classList.contains("hidden");

  mobileMenu.classList.toggle("hidden");

  menuButton.setAttribute("aria-expanded", String(isOpening));
  menuButton.setAttribute(
    "aria-label",
    isOpening ? "Close navigation menu" : "Open navigation menu"
  );

  menuIcon.innerHTML = isOpening
    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>'
    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>';
});
