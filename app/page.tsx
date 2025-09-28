"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function LoginLanding(){
  const [participantId,setParticipantId]=useState("");
  const [accessCode,setAccessCode]=useState("");
  const [loading,setLoading]=useState(true);
  const [err,setErr]=useState("");

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const isAdmin = session.user.user_metadata?.role === 'admin';
        if (isAdmin) {
          window.location.href = '/admin';
        } else {
          window.location.href = '/dashboard';
        }
      } else {
        setLoading(false);
      }
    });
  }, []);

  async function handleLogin(e:any){
    e.preventDefault(); 
    setErr(""); 
    setLoading(true);
    console.log("Login attempt for:", participantId);
    
    try {
      const email = `${participantId}@fit45.participant`;
      
      // Attempt to sign in
      const { data, error } = await supabase.auth.signInWithPassword({ 
        email, 
        password: accessCode 
      });
      
      if (error) throw error;
      console.log("Login successful, user:", data.user?.user_metadata);
      
      // Get the user's role
      const role = data.user?.user_metadata?.role;
      console.log("User role:", role);
      
      // Explicitly redirect based on role
      if (role === 'admin') {
        console.log("Redirecting to admin");
        window.location.href = '/admin';
      } else {
        console.log("Redirecting to dashboard");
        window.location.href = '/dashboard';
      }
    } catch(e:any) { 
      console.error("Login error:", e);
      setErr(e.message || "Invalid credentials"); 
    } finally { 
      setLoading(false); 
    }
  }

  return (
    <div className="login-bg flex items-center justify-center min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="floating-animation text-6xl mb-4">💪</div>
            <h1 className="text-4xl font-bold text-white mb-2">Fit 45 Challenge</h1>
            <p className="text-blue-100 text-lg">Transform Your Life in 45 Days</p>
          </div>

          <div className="bg-white rounded-2xl p-8 card-shadow">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome Back!</h2>
            {err && <div className="mb-4 p-3 rounded bg-red-50 text-red-700">{err}</div>}
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Participant ID</label>
                <input
                  type="text"
                  placeholder="Enter your participant ID (e.g., FIT001)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                  value={participantId}
                  onChange={e=>setParticipantId(e.target.value.trim())}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Access Code</label>
                <input
                  type="password"
                  placeholder="Enter your access code"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                  value={accessCode}
                  onChange={e=>setAccessCode(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 disabled:opacity-50">
                {loading? "Signing in..." : "Login to Challenge"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have access? <a href="/admin" className="text-blue-600 hover:text-blue-700 font-medium">Contact Admin</a>
              </p>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-blue-800">
                <strong>Demo Login:</strong><br/>
                Participant ID: <code className="bg-blue-100 px-2 py-1 rounded">DEMO001</code><br/>
                Access Code: <code className="bg-blue-100 px-2 py-1 rounded">fit45demo</code>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="text-white"><div className="text-2xl mb-2">📊</div><div className="text-sm">Track Progress</div></div>
            <div className="text-white"><div className="text-2xl mb-2">🏆</div><div className="text-sm">Compete & Win</div></div>
            <div className="text-white"><div className="text-2xl mb-2">🎯</div><div className="text-sm">Daily Goals</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}