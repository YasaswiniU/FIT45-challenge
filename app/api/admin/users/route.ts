import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import { Profile } from "@/models/Profile";

export async function GET(req: Request) {
  try {
    console.log("Admin users GET: Starting");
    const user = await requireAdmin();
    console.log("Admin user verified:", user.user_metadata);
    
    await dbConnect();
    console.log("Database connected");
    
    const rows = await Profile.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    
    console.log("Found users:", rows.length);
    return NextResponse.json(rows);
  } catch(e) {
    console.error('Admin users GET error:', e);
    if (e instanceof Error) {
      return NextResponse.json({ error: e.message }, { 
        status: e.message === "Unauthorized" ? 401 : 
               e.message === "Forbidden" ? 403 : 500 
      });
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}