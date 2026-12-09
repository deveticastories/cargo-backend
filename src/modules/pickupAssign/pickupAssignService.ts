
import logger from "../../utils/logger.js";
import mongoose from "mongoose";
import * as pickupAssignRepository from "./pickupAssignRepository.js";
import * as dailyExpenseRepository from "../dailyExpense/dailyExpenseRepository.js";
import PettyCashModel from "../../models/pettyCashModel.js";
import {
    PickupAssignDocument,
} from "../../models/pickupAssignModel.js";

import {
    updateDailyExpenseTotal,
    updatePickupPaymentsTotal,
} from "../pettyCash/pettyCashService.js";

const getPickupStatus = (
    bundleCount: number,
    collectedBundle: number,
): "Pending" | "Partially Collected" | "Collected" => {
    if (collectedBundle === 0) {
        return "Pending";
    }

    if (collectedBundle === bundleCount) {
        return "Collected";
    }

    return "Partially Collected";
};

export const createPickupAssign = async (
    pickupAssignData: Partial<PickupAssignDocument>,
): Promise<PickupAssignDocument> => {
    try {
        logger.info("Creating a new pickup assign", {
            pickupAssignData,
        });

        if (pickupAssignData.lrNo) {
            const existingPickupAssign =
                await pickupAssignRepository.findByLrNo(
                    pickupAssignData.lrNo,
                );

            if (existingPickupAssign) {
                throw new Error(
                    `Pickup assign with LR number '${pickupAssignData.lrNo}' already exists.`,
                );
            }
        }

        const bundleCount = pickupAssignData.bundleCount ?? 0;
        const collectedBundle = pickupAssignData.collectedBundle ?? 0;

        pickupAssignData.pickupStatus = getPickupStatus(
            bundleCount,
            collectedBundle,
        );

        const newPickupAssign =
            await pickupAssignRepository.create({
                ...pickupAssignData,
                sender: pickupAssignData.sender ?? undefined,
                receiver: pickupAssignData.receiver ?? undefined,
            });

        logger.info("Pickup assign created successfully", {
            pickupAssignId: newPickupAssign._id,
            lrNo: newPickupAssign.lrNo,
        });

        return newPickupAssign;
    } catch (error: any) {
        logger.error("Error creating pickup assign", {
            error: error.message,
        });

        throw new Error(error.message);
    }
};

export const editPickupAssign = async (
    pickupAssignId: string,
    pickupAssignData: Partial<PickupAssignDocument>,
): Promise<PickupAssignDocument | null> => {
    try {
        logger.info(`Editing pickup assign with ID ${pickupAssignId}`, {
            pickupAssignData,
        });

        if (pickupAssignData.lrNo) {
            const existingPickupAssign =
                await pickupAssignRepository.findByLrNo(
                    pickupAssignData.lrNo,
                );

            if (
                existingPickupAssign &&
                existingPickupAssign._id.toString() !== pickupAssignId
            ) {
                throw new Error(
                    `Pickup assign with LR number '${pickupAssignData.lrNo}' already exists.`,
                );
            }
        }

        const existingPickupAssign =
            await pickupAssignRepository.findById(pickupAssignId);

        if (!existingPickupAssign) {
            throw new Error(
                `Pickup assign with ID ${pickupAssignId} not found`,
            );
        }

        const bundleCount =
            pickupAssignData.bundleCount ??
            existingPickupAssign.bundleCount;

        const collectedBundle =
            pickupAssignData.collectedBundle ??
            existingPickupAssign.collectedBundle;

        pickupAssignData.pickupStatus = getPickupStatus(
            bundleCount,
            collectedBundle,
        );

        const updatedPickupAssign =
            await pickupAssignRepository.updateById(
                pickupAssignId,
                {
                    ...pickupAssignData,
                    sender:
                        pickupAssignData.sender !== undefined
                            ? pickupAssignData.sender
                            : existingPickupAssign.sender,
                    receiver:
                        pickupAssignData.receiver !== undefined
                            ? pickupAssignData.receiver
                            : existingPickupAssign.receiver,
                },
            );

        if (!updatedPickupAssign) {
            throw new Error(
                `Pickup assign with ID ${pickupAssignId} not found`,
            );
        }

        logger.info("Pickup assign updated successfully", {
            pickupAssignId: updatedPickupAssign._id,
        });

        return updatedPickupAssign;
    } catch (error: any) {
        logger.error("Error updating pickup assign", {
            pickupAssignId,
            error: error.message,
        });

        throw new Error(error.message);
    }
};

export const getAllPickupAssigns = async (): Promise<
    PickupAssignDocument[]
> => {
    try {
        logger.info("Getting all pickup assigns");

        return await pickupAssignRepository.getAllPickupAssigns();
    } catch (error: any) {
        logger.error("Error getting all pickup assigns", {
            error: error.message,
        });

        throw new Error(error.message);
    }
};

export const getPickupAssignById = async (
    id: string,
): Promise<PickupAssignDocument | null> => {
    try {
        logger.info(`Getting pickup assign with ID ${id}`);

        return await pickupAssignRepository.findById(id);
    } catch (error: any) {
        logger.error("Error getting pickup assign", {
            pickupAssignId: id,
            error: error.message,
        });

        throw new Error(error.message);
    }
};

export const deletePickupAssign = async (
    pickupAssignId: string,
): Promise<PickupAssignDocument | null> => {
    try {
        logger.info(`Deleting pickup assign with ID ${pickupAssignId}`);

        const deletedPickupAssign =
            await pickupAssignRepository.deletePickupAssign(
                pickupAssignId,
            );

        if (!deletedPickupAssign) {
            throw new Error(
                `Pickup assign with ID ${pickupAssignId} not found`,
            );
        }

        logger.info("Pickup assign deleted successfully", {
            pickupAssignId,
        });

        return deletedPickupAssign;
    } catch (error: any) {
        logger.error("Error deleting pickup assign", {
            pickupAssignId,
            error: error.message,
        });

        throw new Error(error.message);
    }
};

export const updatePickupAssignStatus = async (
    id: string,
    status: boolean,
    updatedBy?: string,
): Promise<PickupAssignDocument | null> => {
    try {
        logger.info(`Updating status for pickup assign with ID ${id}`, {
            status,
        });

        const updatedPickupAssign =
            await pickupAssignRepository.changePickupAssignStatus(
                id,
                status,
                updatedBy,
            );

        if (!updatedPickupAssign) {
            throw new Error(
                `Pickup assign with ID ${id} not found`,
            );
        }

        if (!status) {
            await updateDailyExpenseTotal();
            await updatePickupPaymentsTotal();
        }

        logger.info("Pickup assign status updated successfully", {
            pickupAssignId: id,
            status,
        });

        return updatedPickupAssign;
    } catch (error: any) {
        logger.error("Error updating pickup assign status", {
            pickupAssignId: id,
            error: error.message,
        });

        throw new Error(error.message);
    }
};

export const updatePaymentStatus = async (
    id: string,
    paymentStatus: "Unpaid" | "Paid",
    updatedBy: string,
    userRole: string,
): Promise<PickupAssignDocument | null> => {
    try {
        const pickupAssign =
            await pickupAssignRepository.findById(id);

        if (!pickupAssign) {
            throw new Error("Pickup assignment not found");
        }

        if (!["Unpaid", "Paid"].includes(paymentStatus)) {
            throw new Error("Invalid payment status");
        }

        if (pickupAssign.paymentStatus === "Paid") {
            if (paymentStatus === "Unpaid") {
                throw new Error(
                    "Paid assignments cannot be changed to Unpaid",
                );
            }

            return pickupAssign;
        }

        if (paymentStatus === "Paid") {
            const amount = Number(pickupAssign.amount);

            if (!Number.isFinite(amount) || amount <= 0) {
                throw new Error("Invalid pickup assignment amount");
            }

            const referenceId = new mongoose.Types.ObjectId(id);

            if (userRole === "Pickup") {
                const existingExpense =
                    await dailyExpenseRepository.findByReference(
                        referenceId,
                    );

                if (existingExpense) {
                    throw new Error(
                        "Petty cash already deducted for this pickup assignment",
                    );
                }

                const pettyCash = await PettyCashModel.findOne({
                    isDeleted: false,
                });

                if (!pettyCash) {
                    throw new Error("Petty Cash record not found");
                }

                if (pettyCash.balanceAfterExpenses < amount) {
                    throw new Error("Insufficient petty cash balance");
                }

                await dailyExpenseRepository.create({
                    date: new Date(),
                    expenseType: "Pickup Assignment",
                    paymentType: "Cash",
                    amount,
                    description: `Petty cash deducted for pickup assignment ${id}`,
                    referenceType: "PickupAssign",
                    referenceId,
                    createdBy: new mongoose.Types.ObjectId(updatedBy),
                    updatedBy: new mongoose.Types.ObjectId(updatedBy),
                });
            }
        }

        const updatedPickupAssign =
            await pickupAssignRepository.changePaymentStatus(
                id,
                paymentStatus,
                updatedBy,
            );

        if (!updatedPickupAssign) {
            throw new Error(
                "Pickup assignment payment status update failed",
            );
        }

        if (paymentStatus === "Paid") {
            await updateDailyExpenseTotal();
            await updatePickupPaymentsTotal();
        }

        logger.info("Pickup assignment payment status updated", {
            pickupAssignId: id,
            paymentStatus,
            userRole,
        });

        return updatedPickupAssign;
    } catch (error: any) {
        logger.error("Update payment status error", {
            pickupAssignId: id,
            paymentStatus,
            error: error.message,
        });

        throw error;
    }
};

export const markCollected = async (
    id: string,
    collectedBundle: number,
    updatedBy?: string,
): Promise<PickupAssignDocument | null> => {
    try {
        logger.info(`Marking pickup assign ${id} as collected`, {
            collectedBundle,
        });

        const pickupAssign =
            await pickupAssignRepository.findById(id);

        if (!pickupAssign) {
            throw new Error(
                `Pickup assign with ID ${id} not found`,
            );
        }

        if (collectedBundle < 0) {
            throw new Error(
                "Collected bundle cannot be less than 0.",
            );
        }

        if (collectedBundle > pickupAssign.bundleCount) {
            throw new Error(
                "Collected bundle cannot be greater than bundle count.",
            );
        }

        const updatedPickupAssign =
            await pickupAssignRepository.markCollected(
                id,
                collectedBundle,
                updatedBy,
            );

        if (!updatedPickupAssign) {
            throw new Error(
                `Pickup assign with ID ${id} not found`,
            );
        }

        logger.info("Pickup assign marked as collected", {
            pickupAssignId: id,
            collectedBundle,
        });

        return updatedPickupAssign;
    } catch (error: any) {
        logger.error("Error marking pickup assign as collected", {
            pickupAssignId: id,
            error: error.message,
        });

        throw new Error(error.message);
    }
};
