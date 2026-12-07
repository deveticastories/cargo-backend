import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel";
import { PickupPartnerDocument } from "./pickupPartnerModel";

export interface PickupAssign extends BaseDocument {
  transport: PickupPartnerDocument["_id"];
  sender?: mongoose.Types.ObjectId;
  receiver?: mongoose.Types.ObjectId;
  lrNo: string;
  bundleCount: number;
  amount: number;
  paymentStatus: "Unpaid" | "Paid";
  pickupStatus: "Pending" | "Partially Collected" | "Collected";
  collectedBundle: number;
  paidBy?: mongoose.Types.ObjectId;
}

export type PickupAssignDocument = PickupAssign & Document;

const PickupAssignSchema: Schema<PickupAssign> = new Schema({
  transport: {
    type: Schema.Types.ObjectId,
    ref: "PickupPartner",
    required: true,
  },
  sender: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
    required: false,
  },
  receiver: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
    required: false,
  },
  lrNo: {
    type: String,
    required: true,
    trim: true,
  },
  bundleCount: {
    type: Number,
    required: true,
    min: 1,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  paymentStatus: {
    type: String,
    enum: ["Unpaid", "Paid"],
    default: "Unpaid",
  },
  pickupStatus: {
    type: String,
    enum: ["Pending", "Partially Collected", "Collected"],
    default: "Pending",
  },
  collectedBundle: {
    type: Number,
    default: 0,
    min: 0,
  },
  paidBy: {
  type: Schema.Types.ObjectId,
  ref: "User",
},
});

PickupAssignSchema.add(BaseSchema);

PickupAssignSchema.index(
  { lrNo: 1 },
  {
    unique: true,
    partialFilterExpression: { isDeleted: false },
  },
);

export default mongoose.model<PickupAssignDocument>(
  "PickupAssign",
  PickupAssignSchema,
);