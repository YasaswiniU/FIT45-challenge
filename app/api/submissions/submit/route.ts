import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import { dbConnect } from "@/lib/db";
import { Challenge } from "@/models/Challenge";
import { Submission } from "@/models/Submission";
import { getDayNumber } from "@/lib/day";
import { getTasksForDay, TaskDef } from "@/lib/tasksConfig";

export async function POST(req: Request){
  const s = supabaseServer();
  const { data:{ user } } = await s.auth.getUser();
  if(!user) return NextResponse.json({ error:"Unauthorized" }, { status:401 });

  const body = await req.json();
  const itemsIn: { taskId:string; completed:boolean; value?:string }[] = Array.isArray(body?.items) ? body.items : [];

  await dbConnect();
  const ch = await Challenge.findOne({ active:true });
  if(!ch) return NextResponse.json({ error:"No active challenge" }, { status:400 });

  const day = getDayNumber(new Date(), ch.startDate);
  if(day===0) return NextResponse.json({ error:"Outside challenge window" }, { status:400 });

  const exists = await Submission.findOne({ userId: user.id, challengeId: ch._id, dayNumber: day });
  if(exists) return NextResponse.json({ error:"Already submitted for today" }, { status:409 });

  const defs: TaskDef[] = getTasksForDay(day);
  const defMap = new Map(defs.map(d=>[d.id,d]));
  for(const it of itemsIn){ if(!defMap.has(it.taskId)) return NextResponse.json({ error:`Unknown taskId: ${it.taskId}` }, { status:400 }); }
  for(const d of defs.filter(x=>x.required)){ if(!itemsIn.find(i=>i.taskId===d.id)) return NextResponse.json({ error:`Missing required task: ${d.id}` }, { status:400 }); }

  const items = defs.map(d=>{
    const incoming = itemsIn.find(i=>i.taskId===d.id) || { completed:false, value:"" };
    const pts = incoming.completed ? (d.points ?? ch.pointsPerTask) : 0;
    return { taskId:d.id, label:d.label, type:d.type, completed: !!incoming.completed, value: (incoming as any).value || "", points: pts };
  });
  const pointsTotal = items.reduce((s,i)=> s+i.points, 0);

  await Submission.create({ userId: user.id, challengeId: ch._id, dayNumber: day, items, pointsTotal });
  return NextResponse.json({ ok:true, dayNumber: day, points: pointsTotal });
}