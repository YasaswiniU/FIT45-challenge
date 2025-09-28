export type TaskDef = {
  id: string;
  label: string;
  type: "check"|"number"|"text"|"choice";
  required?: boolean;
  points?: number;
  options?: string[];
};
const D: Record<number, TaskDef[]> = {
  1: [
    { id:"lesson-key", label:"Watch orientation & enter keyword", type:"text", required:true },
    { id:"protein", label:"Hit baseline protein (≥0.8 g/kg)", type:"number", required:true },
    { id:"calories", label:"Stay within today's calorie target", type:"number" },
    { id:"steps", label:"8–10k steps or 30 active minutes", type:"number" },
    { id:"sleep", label:"Lights out by target bedtime", type:"text" }
  ],
  2: [
    { id:"meal-prep", label:"Plan tomorrow's 3 meals (names only)", type:"text", required:true },
    { id:"veg-serves", label:"2+ veggie serves today", type:"check" },
    { id:"training", label:"Complete scheduled training", type:"check" },
    { id:"walk", label:"15-min post-meal walk (any meal)", type:"check" }
  ],
  3: [
    { id:"fiber", label:"≥25g fiber (or +5g usual)", type:"number" },
    { id:"track", label:"Track all calories today", type:"check", required:true },
    { id:"hydration", label:"≥30 ml/kg water", type:"number" },
    { id:"alcohol", label:"0 alcohol", type:"check" },
    { id:"sleep", label:"7+ hours sleep", type:"number" }
  ],
  4: [
    { id:"protein-source", label:"Try a new protein source", type:"text" },
    { id:"steps", label:"Hit step goal", type:"number" },
    { id:"mobility", label:"10-min mobility", type:"check" },
    { id:"lesson-key", label:"Watch lesson & enter keyword", type:"text", required:true }
  ],
  5: [
    { id:"checkin", label:"Weigh/measure & log", type:"text", required:true },
    { id:"calories", label:"Keep to calorie target", type:"number" },
    { id:"strength", label:"Strength session (RPE 7–8)", type:"check" },
    { id:"sleep", label:"Meet bedtime target", type:"text" }
  ]
};
export function getTasksForDay(day: number): TaskDef[] {
  if (D[day]) return D[day];
  return [
    { id:"lesson-key", label:"Watch lesson & enter keyword", type:"text", required:true },
    { id:"protein", label:"Protein target hit", type:"number" },
    { id:"movement", label:"Movement target met", type:"number" },
    { id:"sleep", label:"Sleep goal met", type:"text" }
  ];
}