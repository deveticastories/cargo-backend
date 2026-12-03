import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel";

export const BUSINESS_CATEGORIES = [
  "Garments",
  "Electronics",
  "Spices & Food",
  "Auto Parts",
  "Machinery",
  "Pharma",
  "Handicrafts",
  "Other",
] as const;

export type BusinessCategory =
  (typeof BUSINESS_CATEGORIES)[number];

export const SHIPMENT_CATEGORIES = [
  "AIR",
  "SEA",
] as const;

export type ShipmentCategory =
  (typeof SHIPMENT_CATEGORIES)[number];

export const POSITION_POSSIBILITIES = [
  "New Enquiry",
  "Quoted",
  "Negotiation",
  "Likely to Close",
  "Won",
  "Lost",
] as const;

export type PositionPossibility =
  (typeof POSITION_POSSIBILITIES)[number];

export const FOLLOW_UP_PRIORITIES = [
  "Low",
  "Medium",
  "High",
] as const;

export type FollowUpPriority =
  (typeof FOLLOW_UP_PRIORITIES)[number];

export interface DailyVisit extends BaseDocument {
  date: Date;
  salesman: mongoose.Types.ObjectId;
  country: mongoose.Types.ObjectId;
  location: string;
  leadName: string;
  businessCategory: BusinessCategory;
  shipmentCategory: ShipmentCategory;
  positionPossibility: PositionPossibility;
  followUpPriority: FollowUpPriority;
}

export type DailyVisitDocument = DailyVisit & Document;

const DailyVisitSchema: Schema<DailyVisitDocument> =
  new Schema<DailyVisitDocument>({
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },

    salesman: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    country: {
      type: Schema.Types.ObjectId,
      ref: "Country",
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    leadName: {
      type: String,
      required: true,
      trim: true,
    },

    businessCategory: {
      type: String,
      enum: BUSINESS_CATEGORIES,
      required: true,
    },

    shipmentCategory: {
      type: String,
      enum: SHIPMENT_CATEGORIES,
      required: true,
    },

    positionPossibility: {
      type: String,
      enum: POSITION_POSSIBILITIES,
      required: true,
      default: "New Enquiry",
    },

    followUpPriority: {
      type: String,
      enum: FOLLOW_UP_PRIORITIES,
      default: "Medium",
      required: true,
    },
  });

DailyVisitSchema.add(BaseSchema);

DailyVisitSchema.index({ date: -1 });
DailyVisitSchema.index({ salesman: 1, date: -1 });
DailyVisitSchema.index({ country: 1 });
DailyVisitSchema.index({ leadName: 1 });
DailyVisitSchema.index({ followUpPriority: 1 });
DailyVisitSchema.index({ businessCategory: 1 });
DailyVisitSchema.index({ shipmentCategory: 1 });
DailyVisitSchema.index({ positionPossibility: 1 });

const DailyVisitModel =
  mongoose.models.DailyVisit ||
  mongoose.model<DailyVisitDocument>(
    "DailyVisit",
    DailyVisitSchema
  );

export default DailyVisitModel;