"use client";
import Header from "@/components/Header";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log("Protected layout effect - loading:", loading, "user:", user?.user_metadata);
    if (!loading && !user) {
      console.log("No user found, redirecting to login");
      router.replace("/");
    } else if (!loading && user) {
      console.log("User authenticated, role:", user.user_metadata?.role);
    }
  }, [user, loading, router]);

  if (loading) {
    console.log("Protected layout - showing loading state");
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    console.log("Protected layout - no user, showing loading");
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Please log in...</div>
      </div>
    );
  }

  return (
    <>
      <Header />
      {children}
    </>
  );
}