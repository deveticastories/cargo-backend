import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel";

export interface LocationEntry {
    latitude: number;
    longitude: number;
    accuracy?: number;
    capturedAt: Date;
}

export interface UserLocation extends BaseDocument {
    userId: mongoose.Types.ObjectId;
    locations: LocationEntry[];
}

export type UserLocationDocument = UserLocation & Document;

const LocationEntrySchema = new Schema<LocationEntry>(
    {
        latitude: {
            type: Number,
            required: true,
            min: -90,
            max: 90,
        },
        longitude: {
            type: Number,
            required: true,
            min: -180,
            max: 180,
        },
        accuracy: {
            type: Number,
            min: 0,
        },
        capturedAt: {
            type: Date,
            required: true,
            default: Date.now,
        },
    },
    { _id: true },
);

const UserLocationSchema: Schema<UserLocation> = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    locations: {
        type: [LocationEntrySchema],
        default: [],
    },
});

UserLocationSchema.add(BaseSchema);

export default mongoose.model<UserLocationDocument>(
    "UserLocation",
    UserLocationSchema,
);