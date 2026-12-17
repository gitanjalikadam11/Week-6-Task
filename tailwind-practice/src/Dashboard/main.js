
import "../style.css";

document.querySelector("#app").innerHTML = `
  <main class="min-h-screen bg-slate-100 font-body">
    <!-- Navbar -->
    <nav class="flex items-center justify-between bg-white px-6 py-4 shadow">
      <h1 class="text-2xl font-bold text-brand">MyDashboard</h1>
      <div class="flex items-center gap-4">
        <span class="hidden text-slate-600 sm:block">Welcome, User</span>
        <div class="flex size-10 items-center justify-center rounded-full bg-brand text-white font-bold">
          U
        </div>
      </div>
    </nav>

    <div class="mx-auto max-w-6xl p-6">
      <h2 class="mb-2 text-3xl font-bold text-slate-800">Dashboard</h2>
      <p class="mb-8 text-slate-500">Here is your account overview.</p>

      <!-- Statistics -->
      <section class="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div class="card">
          <p class="text-sm text-slate-500">Total Students</p>
          <h3 class="mt-2 text-3xl font-bold text-brand">1,250</h3>
          <span class="badge badge-success mt-3 inline-block">+12% Growth</span>
        </div>

        <div class="card">
          <p class="text-sm text-slate-500">Total Courses</p>
          <h3 class="mt-2 text-3xl font-bold text-green-600">24</h3>
          <span class="badge badge-success mt-3 inline-block">Active</span>
        </div>

        <div class="card">
          <p class="text-sm text-slate-500">Pending Tasks</p>
          <h3 class="mt-2 text-3xl font-bold text-orange-500">18</h3>
          <span class="badge badge-warning mt-3 inline-block">Needs Attention</span>
        </div>

        <div class="card">
          <p class="text-sm text-slate-500">Completed Tasks</p>
          <h3 class="mt-2 text-3xl font-bold text-purple-600">86</h3>
          <span class="badge badge-success mt-3 inline-block">Completed</span>
        </div>
      </section>

      <!-- Recent Students -->
      <section class="card">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 class="text-xl font-bold text-slate-800">Recent Students</h3>
          <button class="btn btn-primary">Add Student</button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full min-w-[500px] text-left">
            <thead>
              <tr class="border-b border-slate-200 text-sm text-slate-500">
                <th class="p-3">Name</th>
                <th class="p-3">Course</th>
                <th class="p-3">Status</th>
              </tr>
            </thead>
            <tbody class="text-sm text-slate-700">
              <tr class="border-b border-slate-100">
                <td class="p-3 font-medium">Aarav Sharma</td>
                <td class="p-3">JavaScript</td>
                <td class="p-3"><span class="badge badge-success">Active</span></td>
              </tr>
              <tr class="border-b border-slate-100">
                <td class="p-3 font-medium">Priya Patel</td>
                <td class="p-3">React</td>
                <td class="p-3"><span class="badge badge-warning">Pending</span></td>
              </tr>
              <tr>
                <td class="p-3 font-medium">Rohan Verma</td>
                <td class="p-3">Tailwind CSS</td>
                <td class="p-3"><span class="badge badge-success">Active</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </main>
`;
