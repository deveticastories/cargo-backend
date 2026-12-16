
import mongoose from "mongoose";
import {
    CreditNoteDocument,
} from "../../models/creditNoteModel.js";
import * as creditNoteRepository from "./creditNoteRepository.js";
import {
    updatePettyCashInHandTotal,
    updateSalesmanPaymentsTotal,
} from "../pettyCash/pettyCashService.js";

export const createCreditNote = async (
    data: Partial<CreditNoteDocument>,
    createdBy: mongoose.Types.ObjectId,
): Promise<CreditNoteDocument> => {
    try {
        const creditNote = await creditNoteRepository.create({
            ...data,
            createdBy,
            updatedBy: createdBy,
        });

        await updatePettyCashInHandTotal();
        await updateSalesmanPaymentsTotal();

        return creditNote;
    } catch (error: any) {
        throw new Error(
            error?.message || "Failed to create credit note",
        );
    }
};

export const getAllCreditNotes = async () => {
    const creditNotes =
        await creditNoteRepository.getAllCreditNotes();

    return {
        totalCreditNotes: creditNotes.length,
        creditNoteList: creditNotes,
    };
};

export const getCreditNoteById = async (
    id: string,
): Promise<CreditNoteDocument | null> => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error("Invalid Credit Note ID");
    }

    return creditNoteRepository.findById(id);
};

export const editCreditNote = async (
    id: string,
    data: Partial<CreditNoteDocument>,
    updatedBy: mongoose.Types.ObjectId,
): Promise<CreditNoteDocument> => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error("Invalid Credit Note ID");
        }

        const creditNote = await creditNoteRepository.updateById(
            id,
            {
                ...data,
                updatedBy,
                userUpdatedDate: new Date(),
            },
        );

        if (!creditNote) {
            throw new Error("Credit Note not found");
        }

        await updatePettyCashInHandTotal();
        await updateSalesmanPaymentsTotal();

        return creditNote;
    } catch (error: any) {
        throw new Error(
            error?.message || "Failed to update credit note",
        );
    }
};

export const deleteCreditNote = async (
    id: string,
    deletedBy?: mongoose.Types.ObjectId,
): Promise<CreditNoteDocument> => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error("Invalid Credit Note ID");
        }

        const creditNote = await creditNoteRepository.deleteCreditNote(
            id,
            deletedBy,
        );

        if (!creditNote) {
            throw new Error("Credit Note not found");
        }

        await updatePettyCashInHandTotal();
        await updateSalesmanPaymentsTotal();

        return creditNote;
    } catch (error: any) {
        throw new Error(
            error?.message || "Failed to delete credit note",
        );
    }
};
