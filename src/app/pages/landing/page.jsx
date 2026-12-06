import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col ">
    <header className=" border-b border-gray-200 px-6 py-4">
        <div className="flex flex-row justify-between items-center ">
            <div className="">
          <span className="text-2xl max-md:text-xl font-bold ">NotesDemo</span></div>
          <div className="flex items-center gap-4 ">
            <Link
              href="/auth/login"
              className="text-gray-600 hover:text-indigo-600 text-xl max-md:text-[18px] font-medium"
            >
              Log In
            </Link>
            <Link
              href="/auth/signup"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 max-md:text-[18px] rounded-md text-xl font-medium transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16">
        <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          Full-Stack Demo App
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 max-w-2xl leading-tight mb-4">
          Capture, organize, and search your notes effortlessly.
        </h1>
        <p className="text-gray-600 text-lg max-w-xl mb-8">
          A simple, fast notes workspace built with Next.js and connected to a
          custom REST API with secure cookie authentication.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Link
            href="/auth/signup"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-md font-medium text-base shadow-sm transition"
          >
            Go to Sign Up
          </Link>
          <Link
            href="/auth/login"
            className="bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 px-8 py-3 rounded-md font-medium text-base transition"
          >
            Go to Log In
          </Link>
        </div>

        <div className="max-w-4xl w-full grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2">Full CRUD Control</h3>
            <p className="text-sm text-gray-600">
              Create, edit, delete individual notes, or wipe your entire board
              with one click.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2">Instant Title Search</h3>
            <p className="text-sm text-gray-600">
              Filter through your notes array in real time by title without
              reloading the page.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-2">Cookie Auth</h3>
            <p className="text-sm text-gray-600">
              Protected dashboard and profile routes backed by HTTP-only cookie
              sessions.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-500">
        NotesDemo &mdash; Built with Next.js &amp; Tailwind CSS
      </footer>
    </div>
  );
}