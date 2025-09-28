import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Challenge } from "@/models/Challenge";
import { Submission } from "@/models/Submission";
import { Profile } from "@/models/Profile";

export async function GET(){
  await dbConnect();
  const ch = await Challenge.findOne({ active:true });
  if(!ch) return NextResponse.json([]);
  const agg = await Submission.aggregate([
    { $match: { challengeId: ch._id } },
    { $group: { _id:"$userId", points:{ $sum:"$pointsTotal" }, last:{ $max:"$submittedAt" }, days:{ $sum:1 } } },
    { $sort: { points:-1, last:1 } },
    { $limit: 200 }
  ]);
  const ids = agg.map((a:any)=> a._id);
  const profiles = await Profile.find({ userId: { $in: ids } }).lean();
  const nameMap = new Map(profiles.map(p=> [p.userId, p.fullName||"Participant"]));
  const rows = agg.map((a:any, i:number)=> ({ rank: i+1, userId: a._id, name: nameMap.get(a._id) || "Participant", points: a.points, days: a.days }));
  return NextResponse.json(rows);
}