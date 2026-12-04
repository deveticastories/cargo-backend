import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel.js";

export const FOLLOWUP_STATUSES = [
  "Pending",
  "In Progress",
  "Completed",
  "Cancelled",
] as const;

export type FollowUpStatus =
  (typeof FOLLOWUP_STATUSES)[number];

export interface FollowUpCall extends BaseDocument {
  dailyVisit: mongoose.Types.ObjectId;
  assignedTo: mongoose.Types.ObjectId;
  instructionNote?: string;
  followUpStatus: FollowUpStatus;
  assignedDate: Date;
  completedDate?: Date;
}

export type FollowUpCallDocument = FollowUpCall & Document;

const FollowUpCallSchema = new Schema<FollowUpCallDocument>({
  dailyVisit: {
    type: Schema.Types.ObjectId,
    ref: "DailyVisit",
    required: true,
  },

  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  instructionNote: {
    type: String,
    trim: true,
    default: "",
  },

  followUpStatus: {
    type: String,
    enum: FOLLOWUP_STATUSES,
    default: "Pending",
  },

  assignedDate: {
    type: Date,
    default: Date.now,
  },

  completedDate: {
    type: Date,
  },
});

FollowUpCallSchema.add(BaseSchema);

export default mongoose.models.FollowUpCall ||
  mongoose.model<FollowUpCallDocument>(
    "FollowUpCall",
    FollowUpCallSchema,
  );