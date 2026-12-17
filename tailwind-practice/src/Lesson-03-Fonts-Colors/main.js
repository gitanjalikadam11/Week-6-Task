
import '../style.css'

document.querySelector('#app').innerHTML = `

  <div class="min-h-screen bg-gray-100 p-8">

    <div class="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-lg">

      <h1 class="text-center text-3xl font-extrabold text-blue-600">
        My Profile
      </h1>

      <h2 class="mt-6 text-2xl font-bold text-gray-800">
        Gitanjali Kadam
      </h2>

      <p class="mt-2 text-lg font-medium text-purple-600">
        Aspiring Full Stack Developer
      </p>

      <p class="mt-4 text-base leading-7 text-gray-600">
        I have completed my MSc in Computer Science.
        I am interested in web development and learning
        modern technologies.
      </p>

      <h3 class="mt-6 text-xl font-bold text-gray-800">
        My Skills
      </h3>

      <div class="mt-4 flex flex-wrap gap-3">

        <span class="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
          HTML
        </span>

        <span class="rounded-full bg-green-100 px-4 py-2 text-green-700">
          CSS
        </span>

        <span class="rounded-full bg-yellow-100 px-4 py-2 text-yellow-700">
          JavaScript
        </span>

        <span class="rounded-full bg-purple-100 px-4 py-2 text-purple-700">
          Python
        </span>

        <span class="rounded-full bg-pink-100 px-4 py-2 text-pink-700">
          SQL
        </span>

      </div>

      <button class="mt-8 w-full rounded-lg bg-blue-600 py-3 font-bold text-white">
        Contact Me
      </button>

    </div>

  </div>

`
