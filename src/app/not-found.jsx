import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="flex text-left border-b border-gray-200  px-6 py-4 bg-white">
        <div className=" mx-auto flex  items-center w-full">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            NotesDemo
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16">
        <span className="bg-indigo-100 text-indigo-700 text-sm font-bold px-4 py-1 rounded-full mb-4">
          404 Error
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3">
          Page not found
        </h1>
        <p className="text-gray-600 text-base max-w-md mb-8">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been
          moved or doesn&apos;t exist.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/pages/dashboard"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-md font-medium text-sm shadow-sm transition"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/"
            className="bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 px-6 py-2.5 rounded-md font-medium text-sm transition"
          >
            Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}