import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { dbConnect } from "@/lib/db";
import { Profile } from "@/models/Profile";

export async function POST(req: Request){
  const secret = req.headers.get("x-seed-secret");
  if(secret !== process.env.ADMIN_SEED_SECRET) return NextResponse.json({ error:"Forbidden" }, { status:403 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const srv = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const admin = createClient(url, srv);
  const username = process.env.ADMIN_USERNAME || "yummadi";
  const password = process.env.ADMIN_PASSWORD || "adminyas";
  const aliasEmail = `${username}@fit45.participant`;

  // create or get user
  const { data: existing } = await admin.auth.admin.listUsers();
  const found = existing.users.find(u=> u.email === aliasEmail);
  let uid = found?.id;
  if(!uid){
    const { data, error } = await admin.auth.admin.createUser({
      email: aliasEmail,
      password,
      email_confirm: true,
      user_metadata: { role:"admin", participantId: username }
    });
    if(error) return NextResponse.json({ error: error.message }, { status:400 });
    uid = data.user!.id;
  }else{
    // ensure metadata role
    await admin.auth.admin.updateUserById(uid, { user_metadata: { role:"admin", participantId: username }});
  }

  await dbConnect();
  await Profile.findOneAndUpdate(
    { userId: uid },
    { $set: { userId: uid, participantId: username, fullName: "Admin", realEmail: "admin@fit45.local", role:"admin", mustReset:false }},
    { upsert:true }
  );

  return NextResponse.json({ ok:true, adminUserId: uid, email: aliasEmail });
}