import mongoose, { Schema, Document } from "mongoose";
import { BaseDocument, BaseSchema } from "./baseModel.js";

export interface PettyCash extends BaseDocument {
    pettyCashInHand: number;
    balanceAfterExpenses: number;
    pickupPayments: number;
    dailyExpense: number;
    salesmanPayments: number;
}

export type PettyCashDocument = PettyCash & Document;

const PettyCashSchema: Schema = new Schema({
    pettyCashInHand: {
        type: Number,
        required: true,
        default: 0,
    },
    balanceAfterExpenses: {
        type: Number,
        required: true,
        default: 0,
    },
    pickupPayments: {
        type: Number,
        required: true,
        default: 0,
    },
    dailyExpense: {
        type: Number,
        required: true,
        default: 0,
    },
    salesmanPayments: {
        type: Number,
        required: true,
        default: 0,
    },
});

PettyCashSchema.add(BaseSchema);

export default mongoose.model<PettyCashDocument>(
    "PettyCash",
    PettyCashSchema,
);