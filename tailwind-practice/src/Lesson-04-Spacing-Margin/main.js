
import '../style.css'

document.querySelector('#app').innerHTML = `
    <div class="min-h-screen bg-gray-100 p-8">

        <h1 class="text-center text-4xl font-bold text-blue-600">
            Spacing, Padding & Margin
        </h1>

        <p class="mt-4 text-center text-lg text-gray-600">
            Learning spacing utilities in Tailwind CSS.
        </p>

        <div class="mx-auto mt-10 max-w-xl rounded-xl bg-white p-8 shadow-lg">

            <h2 class="mb-4 text-2xl font-bold text-gray-800">
                Understanding Spacing
            </h2>

            <div class="mb-6 rounded-lg bg-blue-100 p-4">
                <p class="font-semibold text-blue-800">
                    Padding Example
                </p>
                <p class="mt-2 text-gray-700">
                    This box uses p-4 for inner spacing.
                </p>
            </div>

            <div class="mt-6 rounded-lg bg-green-100 p-4">
                <p class="font-semibold text-green-800">
                    Margin Example
                </p>
                <p class="mt-2 text-gray-700">
                    This box uses mt-6 for top spacing.
                </p>
            </div>

            <div class="mt-6 rounded-lg bg-purple-100 px-8 py-4">
                <p class="font-semibold text-purple-800">
                    Different Padding
                </p>
                <p class="mt-2 text-gray-700">
                    This box uses px-8 and py-4.
                </p>
            </div>

            <button class="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
                Learn More
            </button>

        </div>
    </div>
`
