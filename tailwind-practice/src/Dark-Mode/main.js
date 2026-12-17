
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body transition-colors duration-300">
    <div class="mx-auto max-w-4xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Dark Mode
      </h1>
      <p class="mb-8 text-slate-600">
        Practice dark mode styles with Tailwind CSS.
      </p>

      <div id="theme-card" class="rounded-2xl bg-white p-8 shadow-lg transition-colors duration-300">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-2xl font-bold text-slate-800">
            Welcome Back!
          </h2>

          <button
            id="theme-toggle"
            class="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
          >
            Switch Theme
          </button>
        </div>

        <p class="mb-6 text-slate-600">
          This card changes its appearance when you switch between light and dark mode.
        </p>

        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-lg bg-blue-100 p-5">
            <h3 class="mb-2 font-semibold text-blue-900">Light Card</h3>
            <p class="text-sm text-blue-800">Example content for your dashboard.</p>
          </div>

          <div class="rounded-lg bg-purple-100 p-5">
            <h3 class="mb-2 font-semibold text-purple-900">Another Card</h3>
            <p class="text-sm text-purple-800">Practice background and text colors.</p>
          </div>
        </div>
      </div>
    </div>
  </main>
`;

const main = document.querySelector("main");
const card = document.querySelector("#theme-card");
const heading = card.querySelector("h2");
const description = card.querySelector("p");
const toggle = document.querySelector("#theme-toggle");
const innerCards = card.querySelectorAll(".grid > div");

toggle.addEventListener("click", () => {
  const isDark = card.classList.toggle("dark");

  card.classList.toggle("bg-white", !isDark);
  card.classList.toggle("bg-slate-900", isDark);

  heading.classList.toggle("text-slate-800", !isDark);
  heading.classList.toggle("text-white", isDark);

  description.classList.toggle("text-slate-600", !isDark);
  description.classList.toggle("text-slate-300", isDark);

  innerCards.forEach((item) => {
    item.classList.toggle("bg-blue-100", !isDark && item === innerCards[0]);
    item.classList.toggle("bg-purple-100", !isDark && item === innerCards[1]);
    item.classList.toggle("bg-slate-800", isDark);

    const title = item.querySelector("h3");
    const text = item.querySelector("p");

    title.classList.toggle("text-blue-900", !isDark && item === innerCards[0]);
    title.classList.toggle("text-purple-900", !isDark && item === innerCards[1]);
    title.classList.toggle("text-white", isDark);

    text.classList.toggle("text-blue-800", !isDark && item === innerCards[0]);
    text.classList.toggle("text-purple-800", !isDark && item === innerCards[1]);
    text.classList.toggle("text-slate-300", isDark);
  });

  toggle.textContent = isDark ? "Switch to Light" : "Switch to Dark";
});
