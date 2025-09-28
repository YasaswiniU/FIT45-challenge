import { Schema, model, models, Types } from "mongoose";
const ItemSchema = new Schema({
  taskId: { type:String, required:true },
  label: { type:String, required:true },
  type: { type:String, enum:["check","number","text","choice"], required:true },
  completed: { type:Boolean, required:true },
  value: { type:String, default:"" },
  points: { type:Number, required:true }
},{ _id:false });

const SubmissionSchema = new Schema({
  userId: { type:String, required:true, index:true }, // Supabase user ID
  challengeId: { type: Types.ObjectId, ref:"Challenge", required:true, index:true },
  dayNumber: { type:Number, required:true, min:1, max:45 },
  items: { type:[ItemSchema], required:true },
  pointsTotal: { type:Number, required:true },
  submittedAt: { type:Date, default:()=>new Date() }
},{ timestamps:true });

SubmissionSchema.index({ userId:1, challengeId:1, dayNumber:1 }, { unique:true });

export const Submission = models.Submission || model("Submission", SubmissionSchema);