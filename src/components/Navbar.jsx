"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await api.logout();
    router.push("/auth/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <Link
        href="/pages/dashboard"
        className="text-xl font-bold text-indigo-600"
      >
        NotesDemo
      </Link>
      <div className="flex items-center gap-6">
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
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-md text-sm font-medium transition cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
