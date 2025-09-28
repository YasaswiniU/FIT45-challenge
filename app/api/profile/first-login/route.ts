import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import { dbConnect } from "@/lib/db";
import { Profile } from "@/models/Profile";
export async function POST(){
  const s = supabaseServer();
  const { data:{ user } } = await s.auth.getUser();
  if(!user) return NextResponse.json({ error:"Unauthorized" }, { status:401 });
  await dbConnect();
  await Profile.findOneAndUpdate({ userId: user.id }, { $set: { mustReset:false, lastLoginAt: new Date() }});
  return NextResponse.json({ ok:true });
}