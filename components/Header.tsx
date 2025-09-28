"use client";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
export default function Header(){
  const { user } = useAuth();
  return (
    <header className="gradient-bg text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Fit 45 Challenge</h1>
            <p className="text-blue-100">Transform in 45 Days</p>
            {user && (
              <nav className="mt-4 space-x-4">
                <Link href="/dashboard" className="hover:text-blue-200">Dashboard</Link>
                <Link href="/history" className="hover:text-blue-200">History</Link>
                <Link href="/leaderboard" className="hover:text-blue-200">Leaderboard</Link>
                {user.user_metadata?.role === 'admin' && (
                  <Link href="/admin" className="hover:text-blue-200">Admin</Link>
                )}
              </nav>
            )}
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100">Welcome{user ? "," : ""}</div>
            <div className="font-semibold text-lg">{user ? (user.user_metadata?.participantId || "Participant") : "Guest"}</div>
            {user ? (
              <form action="/auth/signout" method="post" className="mt-2">
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Logout</button>
              </form>
            ) : (
              <Link href="/" className="underline">Login</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}