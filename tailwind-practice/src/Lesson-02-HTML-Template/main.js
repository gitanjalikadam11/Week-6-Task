
import '../style.css'

document.querySelector('#app').innerHTML = `

  <div class="min-h-screen bg-gray-100">

    <!-- Header -->
    <header class="bg-blue-600 p-5 text-white">
      <h1 class="text-3xl font-bold">
        My Website
      </h1>
    </header>

    <!-- Navigation -->
    <nav class="flex gap-6 bg-gray-800 p-4 text-white">
      <a href="#" class="hover:text-yellow-300">Home</a>
      <a href="#" class="hover:text-yellow-300">About</a>
      <a href="#" class="hover:text-yellow-300">Services</a>
      <a href="#" class="hover:text-yellow-300">Contact</a>
    </nav>

    <!-- Main Content -->
    <main class="mx-auto max-w-5xl p-8">

      <section class="rounded-lg bg-white p-6 shadow">

        <h2 class="text-2xl font-bold text-gray-800">
          Welcome to My Website
        </h2>

        <p class="mt-4 text-gray-600">
          I am learning HTML and Tailwind CSS.
          This is my second practical lesson.
        </p>

      </section>

      <section class="mt-6 rounded-lg bg-white p-6 shadow">

        <h2 class="text-2xl font-bold">
          About Me
        </h2>

        <p class="mt-3 text-gray-600">
          I have completed my MSc in Computer Science.
          I am interested in Full Stack Development.
        </p>

      </section>

    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 p-5 text-center text-white">
      <p>Copyright 2026 My Website</p>
    </footer>

  </div>

`
