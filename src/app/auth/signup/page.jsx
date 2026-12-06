"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import Loading from "@/components/loading";
import { useRef } from "react";
export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
const passwordRef = useRef(null)
  const usernameRef = useRef(null)
    const [loading, setLoading] = useState(false);


  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true)
      await api.signup({ username, password });
       usernameRef.current.value = ""
      passwordRef.current.value = ""
      setLoading(false)
      router.push("/pages/dashboard");
    } catch (err) {
       usernameRef.current.value = ""
      passwordRef.current.value = ""
      setLoading(false) 

      setError("Signup failed. Username might already exist.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create an Account
        </h1>
        {error && (
          <p className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-4">
            {error}
          </p>
        )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              ref={usernameRef}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-black"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              ref={passwordRef}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-black"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 mt-5 text-white py-2 rounded-md font-medium cursor-pointer hover:bg-indigo-700 transition"
            onClick={handleSignup}
          >
            Sign Up
          </button>
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-indigo-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
        {loading && (
              <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
                <Loading />
              </div>
            )}
    </div>
  );
}