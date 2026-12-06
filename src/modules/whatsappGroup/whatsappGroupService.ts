
import mongoose from "mongoose";
import { WhatsAppGroupsDocument } from "../../models/whatsappGroupModel";
import logger from "../../utils/logger";
import * as whatsappGroupsRepository from "./whatsappGroupRepository";
import { normalizePhoneNumbers } from "../../utils/phoneNumber";


export const createWhatsAppGroup = async (
    groupData: Partial<WhatsAppGroupsDocument>,
): Promise<WhatsAppGroupsDocument> => {
    try {
        if (!groupData.name?.trim()) {
            throw new Error("WhatsApp group name is required");
        }

        const mobilenumbers = normalizePhoneNumbers(
            groupData.mobilenumbers || [],
        );

        const group = await whatsappGroupsRepository.create({
            ...groupData,
            name: groupData.name.trim(),
            mobilenumbers,
        });

        logger.info("WhatsApp group created successfully", {
            groupId: group._id,
            totalNumbers: mobilenumbers.length,
        });

        return group;
    } catch (error: unknown) {
        logger.error("Error creating WhatsApp group", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw new Error(
            error instanceof Error
                ? error.message
                : "Failed to create WhatsApp group",
        );
    }
};

export const getWhatsAppGroupById = async (
    id: string,
): Promise<WhatsAppGroupsDocument | null> => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error("Invalid WhatsApp group ID");
        }

        return await whatsappGroupsRepository.findById(id);
    } catch (error: unknown) {
        logger.error("Error getting WhatsApp group", {
            groupId: id,
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw new Error(
            error instanceof Error
                ? error.message
                : "Failed to get WhatsApp group",
        );
    }
};

export const getAllWhatsAppGroups = async (): Promise<
    WhatsAppGroupsDocument[]
> => {
    try {
        return await whatsappGroupsRepository.getAllWhatsAppGroups();
    } catch (error: unknown) {
        logger.error("Error getting WhatsApp groups", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw new Error(
            error instanceof Error
                ? error.message
                : "Failed to get WhatsApp groups",
        );
    }
};

export const editWhatsAppGroup = async (
    id: string,
    updateData: {
        name?: string;
        addNumbers?: string[];
        removeNumbers?: string[];
    },
): Promise<WhatsAppGroupsDocument | null> => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error("Invalid WhatsApp group ID");
        }

        const updatedData = {
            ...updateData,
            name: updateData.name?.trim(),
            addNumbers: updateData.addNumbers
                ? normalizePhoneNumbers(updateData.addNumbers)
                : undefined,
            removeNumbers: updateData.removeNumbers
                ? normalizePhoneNumbers(updateData.removeNumbers)
                : undefined,
        };

        const updatedGroup =
            await whatsappGroupsRepository.updateById(
                id,
                updatedData,
            );

        if (!updatedGroup) {
            throw new Error("WhatsApp group not found");
        }

        return updatedGroup;
    } catch (error: unknown) {
        logger.error("Error updating WhatsApp group", {
            groupId: id,
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw new Error(
            error instanceof Error
                ? error.message
                : "Failed to update WhatsApp group",
        );
    }
};

export const deleteWhatsAppGroup = async (
    id: string,
): Promise<WhatsAppGroupsDocument | null> => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error("Invalid WhatsApp group ID");
        }

        const deletedGroup =
            await whatsappGroupsRepository.deleteWhatsAppGroup(id);

        if (!deletedGroup) {
            throw new Error("WhatsApp group not found");
        }

        return deletedGroup;
    } catch (error: unknown) {
        logger.error("Error deleting WhatsApp group", {
            groupId: id,
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw new Error(
            error instanceof Error
                ? error.message
                : "Failed to delete WhatsApp group",
        );
    }
};
