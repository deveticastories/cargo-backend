
import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel.js";

export const FOLLOWUP_STATUSES = [
  "Pending",
  "In Progress",
  "Completed",
  "Cancelled",
  "Assigned"
] as const;

export type FollowUpStatus =
  (typeof FOLLOWUP_STATUSES)[number];

export const CALL_OUTCOMES = [
  "Interested",
  "Will confirm later",
  "Shipment planned",
  "Not interested",
  "No answer – retry",
] as const;

export type CallOutcome = (typeof CALL_OUTCOMES)[number];

export interface FollowUpCall extends BaseDocument {
  customer?: mongoose.Types.ObjectId | null;
  dailyVisit?: mongoose.Types.ObjectId | null;
  assignedTo: mongoose.Types.ObjectId;
  customerVisitAssignedTo?: mongoose.Types.ObjectId | null;
  instructionNote?: string;
  followUpStatus: FollowUpStatus;
  callOutcome?: CallOutcome | null;
  assignedDate: Date;
  completedDate?: Date | null;
}

export type FollowUpCallDocument = FollowUpCall & Document;

const FollowUpCallSchema = new Schema<FollowUpCallDocument>({
  customer: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
    default: null,
  },

  dailyVisit: {
    type: Schema.Types.ObjectId,
    ref: "DailyVisit",
    default: null,
  },

  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  customerVisitAssignedTo: {
    type: Schema.Types.ObjectId,
    ref: "User",
    default: null,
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

  callOutcome: {
    type: String,
    enum: CALL_OUTCOMES,
    default: null,
  },

  assignedDate: {
    type: Date,
    default: Date.now,
  },

  completedDate: {
    type: Date,
    default: null,
  },
});

FollowUpCallSchema.index({ customer: 1 });
FollowUpCallSchema.index({ dailyVisit: 1 });
FollowUpCallSchema.index({ assignedTo: 1 });
FollowUpCallSchema.index({ customerVisitAssignedTo: 1 });
FollowUpCallSchema.index({ followUpStatus: 1 });
FollowUpCallSchema.index({ callOutcome: 1 });

FollowUpCallSchema.add(BaseSchema);

export default mongoose.models.FollowUpCall ||
  mongoose.model<FollowUpCallDocument>(
    "FollowUpCall",
    FollowUpCallSchema,
  );
