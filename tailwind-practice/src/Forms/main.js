
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 p-6 font-body">
    <div class="mx-auto max-w-2xl">
      <h1 class="mb-2 text-3xl font-bold text-slate-800">
        Tailwind CSS Forms
      </h1>
      <p class="mb-8 text-slate-600">
        Practice styling different form elements.
      </p>

      <form class="space-y-5 rounded-2xl bg-white p-8 shadow-lg">

        <!-- Name -->
        <div>
          <label for="name" class="mb-2 block font-semibold text-slate-700">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            class="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="mb-2 block font-semibold text-slate-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            class="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="mb-2 block font-semibold text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            class="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <!-- Select -->
        <div>
          <label for="course" class="mb-2 block font-semibold text-slate-700">
            Select Course
          </label>
          <select
            id="course"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">Choose a course</option>
            <option>HTML & CSS</option>
            <option>JavaScript</option>
            <option>React</option>
            <option>Tailwind CSS</option>
          </select>
        </div>

        <!-- Message -->
        <div>
          <label for="message" class="mb-2 block font-semibold text-slate-700">
            Message
          </label>
          <textarea
            id="message"
            rows="4"
            placeholder="Write your message..."
            class="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          ></textarea>
        </div>

        <!-- Checkbox -->
        <div class="flex items-center gap-3">
          <input
            id="terms"
            type="checkbox"
            class="size-5 accent-blue-600"
          />
          <label for="terms" class="text-sm text-slate-600">
            I agree to the terms and conditions.
          </label>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Submit Form
        </button>

      </form>
    </div>
  </main>
`;

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Form submitted successfully!");
});
