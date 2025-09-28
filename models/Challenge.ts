import { Schema, model, models } from "mongoose";
const ChallengeSchema = new Schema({
  name: { type:String, required:true },
  startDate: { type:Date, required:true },
  endDate: { type:Date, required:true },
  pointsPerTask: { type:Number, default:10 },
  active: { type:Boolean, default:true }
},{ timestamps:true });
export const Challenge = models.Challenge || model("Challenge", ChallengeSchema);