"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";

type Row = { _id:string; participantId:string; fullName:string; realEmail:string; mustReset:boolean; role:string; createdAt:string };

export default function Admin(){
  const { user } = useAuth();
  const router = useRouter();
  
  const [participantId, setPid] = useState("");
  const [fullName, setName] = useState("");
  const [realEmail, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [rows, setRows] = useState<Row[]>([]);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      console.log("Fetching users...");
      const r = await fetch("/api/admin/users", {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });
      
      console.log("Response received:", r.status, r.statusText);
      const data = await r.json();
      console.log("Response data:", data);
      
      if (!r.ok) throw new Error(data.error || "Failed to load users");
      setRows(data);
    } catch (e) {
      console.error("Error loading users:", e);
      setMsg(e instanceof Error ? e.message : "Failed to load users");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log("Admin page mounted, user:", user?.user_metadata);
    if (user?.user_metadata?.role !== 'admin') {
      console.log("Not admin, redirecting to dashboard");
      router.replace('/dashboard');
      return;
    }
    fetchUsers();
  }, [user, router]);

  async function addUser(e: React.FormEvent){
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const r = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantId, fullName, realEmail })
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Failed");
      setMsg(`User created. Email sent to ${realEmail}`);
      setPid("");
      setName("");
      setEmail("");
      await fetchUsers();
    } catch(e) {
      setMsg(e instanceof Error ? e.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl p-8 card-shadow">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Admin — Add Participants</h2>
          {isLoading && <div className="text-blue-600">Loading...</div>}
        </div>
        
        {msg && (
          <div className={`mb-4 p-3 rounded ${
            msg.startsWith("User created") ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>{msg}</div>
        )}
        
        <form onSubmit={addUser} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div>
            <label className="text-sm">Participant ID</label>
            <input 
              className="w-full border rounded-lg px-3 py-2"
              required
              value={participantId}
              onChange={e => setPid(e.target.value.trim())}
              placeholder="FIT001"
            />
          </div>
          <div>
            <label className="text-sm">Full Name</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              required
              value={fullName}
              onChange={e => setName(e.target.value)}
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="text-sm">Email (for notifications)</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              required
              type="email"
              value={realEmail}
              onChange={e => setEmail(e.target.value)}
              placeholder="user@gmail.com"
            />
          </div>
          <button
            disabled={loading}
            className="bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add & Send Email"}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl p-8 card-shadow mt-6">
        <h3 className="text-xl font-semibold mb-4">Recent Users</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-4">PID</th>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Must Reset?</th>
                <th className="py-2 pr-4">Role</th>
                <th className="py-2">Created</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r._id} className="border-b">
                  <td className="py-2 pr-4">{r.participantId}</td>
                  <td className="py-2 pr-4">{r.fullName}</td>
                  <td className="py-2 pr-4">{r.realEmail}</td>
                  <td className="py-2 pr-4">{r.mustReset ? "Yes" : "No"}</td>
                  <td className="py-2 pr-4">{r.role}</td>
                  <td className="py-2">{new Date(r.createdAt).toLocaleString()}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td className="py-4 text-gray-500" colSpan={6}>
                    {isLoading ? "Loading..." : "No users yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}