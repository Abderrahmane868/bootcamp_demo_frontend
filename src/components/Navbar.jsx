"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setIsOpen(false);
      router.push("/auth/login");
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className=" mx-auto px-6 py-4 flex justify-between items-center  w-full">
        <div className="">
          <Link
            href="/pages/dashboard"
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold text-indigo-600"
          >
            NotesDemo
          </Link>
        </div>
        <div className="hidden md:flex items-center gap-6  text-xl">
          <Link
            href="/pages/dashboard"
            className="text-gray-600 hover:text-indigo-600 font-medium"
          >
            Dashboard
          </Link>
          <Link
            href="/pages/profile"
            className="text-gray-600 hover:text-indigo-600 font-medium"
          >
            Profile
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 cursor-pointer hover:bg-red-600 text-white px-4 py-1.5 rounded-md text-sm font-medium transition"
          >
            Logout
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
          className="md:hidden text-gray-600 hover:text-indigo-600 focus:outline-none p-1"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200 px-6 py-4 space-y-3 bg-white">
          <Link
            href="/pages/dashboard"
            onClick={() => setIsOpen(false)}
            className="block text-gray-600 hover:text-indigo-600 font-medium py-1"
          >
            Dashboard
          </Link>
          <Link
            href="/pages/profile"
            onClick={() => setIsOpen(false)}
            className="block text-gray-600 hover:text-indigo-600 font-medium py-1"
          >
            Profile
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
