"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { api } from "@/lib/api";
import Loading from "@/components/loading";
export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const getUser = async () => {
      try {
        setLoading(true) 
        const user = await api.getInfo();
        setUsername(user.username);
        setLoading(false)
      } catch (err) {
                setLoading(false)

        router.push("/auth/login");
      }
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await api.logout();
    router.push("/auth/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-md mx-auto mt-16 bg-white p-8 rounded-lg shadow-md text-center">
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
          {username.charAt(0).toUpperCase()}
        </div>
        <h1 className="text-xl font-bold text-gray-800 mb-1">{username}</h1>
        <p className="text-sm text-gray-500 mb-6">Demo Account</p>
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-md font-medium transition"
        >
          Logout
        </button>
      </main>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
          <Loading />
        </div>
      )}
    </div>
  );
}
