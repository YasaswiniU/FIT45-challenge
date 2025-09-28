import { Schema, model, models } from "mongoose";
const ProfileSchema = new Schema({
  userId: { type:String, required:true, unique:true },
  fullName: { type:String, default:"Participant" },
  participantId: { type:String, required:true, unique:true },
  realEmail: { type:String, required:true },
  role: { type:String, enum:["participant","admin"], default:"participant" },
  mustReset: { type:Boolean, default:true },
  lastLoginAt: { type:Date }
},{ timestamps:true });
export const Profile = models.Profile || model("Profile", ProfileSchema);