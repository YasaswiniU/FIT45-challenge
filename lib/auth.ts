import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function requireUser() {
  const cookieStore = cookies();
  const supabase = createRouteHandlerClient({ cookies: () => cookieStore });
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  const role = (user.user_metadata?.role as string) || "";
  if (role !== "admin") throw new Error("Forbidden");
  return user;
}
export function aliasEmailFromParticipantId(pid: string) {
  return `${pid}@fit45.participant`; // internal-only alias
}