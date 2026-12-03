import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel";

export type CreditNoteAssigned = "Our Pickup Boy" | "Other";
export interface CreditNote extends BaseDocument {
  amount: number;
  description?: string;
  assigned: CreditNoteAssigned;
}

export type CreditNoteDocument = CreditNote & Document;

const CreditNoteSchema: Schema<CreditNote> = new Schema({
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  description: {
    type: String,
    trim: true,
  },
  assigned: {
  type: String,
  enum: ["Our Pickup Boy", "Other"],
  required: true,
  default: "Other",
},
});

CreditNoteSchema.add(BaseSchema);

export default mongoose.model<CreditNoteDocument>(
  "CreditNote",
  CreditNoteSchema,
);