import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Challenge } from "@/models/Challenge";
import { getDayNumber } from "@/lib/day";
import { getTasksForDay } from "@/lib/tasksConfig";

export async function GET(){
  await dbConnect();
  let ch = await Challenge.findOne({ active:true }).lean();
  if(!ch){
    ch = await Challenge.create({
      name: process.env.CHALLENGE_NAME || "Fit 45",
      startDate: new Date(process.env.CHALLENGE_START || "2025-10-07"),
      endDate: new Date(process.env.CHALLENGE_END || "2025-11-20"),
      pointsPerTask: Number(process.env.POINTS_PER_TASK || 10),
      active: true
    }).then(d=> d.toObject());
  }
  // Ensure ch is not an array and has startDate
  if (Array.isArray(ch)) {
    ch = ch[0];
  }
  const day = getDayNumber(new Date(), ch?.startDate);
  const tasks = day ? getTasksForDay(day) : [];
  if (!ch) {
    return NextResponse.json({ error: "Challenge not found" }, { status: 404 });
  }
  return NextResponse.json({ challenge: ch, dayNumber: day, pointsPerTask: ch.pointsPerTask, tasks });
}