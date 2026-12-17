
import '../style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-gray-100 p-8">

    <h1 class="text-4xl font-bold text-blue-600 text-center">
      Hello Tailwind CSS!
    </h1>

    <p class="mt-5 text-center text-lg text-gray-600">
      I am learning Tailwind CSS step by step.
    </p>

    <div class="mx-auto mt-8 max-w-md rounded-xl bg-white p-6 shadow-lg">

      <h2 class="text-2xl font-bold text-gray-800">
        About Me
      </h2>

      <p class="mt-3 text-gray-600">
        I am a Computer Science graduate learning frontend development.
      </p>

      <button class="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white">
        Learn More
      </button>

    </div>

  </div>
`
