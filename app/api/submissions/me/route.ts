import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import { dbConnect } from "@/lib/db";
import { Challenge } from "@/models/Challenge";
import { Submission } from "@/models/Submission";

export async function GET(){
  const s = supabaseServer();
  const { data:{ user } } = await s.auth.getUser();
  if(!user) return NextResponse.json([], { status:200 });

  await dbConnect();
  const ch = await Challenge.findOne({ active:true });
  if(!ch) return NextResponse.json([]);
  const list = await Submission.find({ userId: user.id, challengeId: ch._id }).sort({ dayNumber:-1 }).lean();
  return NextResponse.json(list);
}