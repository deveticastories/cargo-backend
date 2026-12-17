
import PettyCashModel from "../../models/pettyCashModel.js";
import DailyExpenseModel from "../../models/dailyExpenseModel.js";
import PickupAssignModel from "../../models/pickupAssignModel.js";
import CreditNoteModel from "../../models/creditNoteModel.js";
import UserModel from "../../models/userModel.js";
import RoleModel from "../../models/roleModel.js";
import logger from "../../utils/logger.js";

export const initializePettyCash = async () => {
    try {
        let pettyCash = await PettyCashModel.findOne({
            isDeleted: false,
        });

        if (!pettyCash) {
            pettyCash = await PettyCashModel.create({
                pettyCashInHand: 0,
                balanceAfterExpenses: 0,
                pickupPayments: 0,
                dailyExpense: 0,
                salesmanPayments: 0,
            });

            logger.info("Petty cash initialized successfully");
        }

        await updatePettyCashInHandTotal();
        await updateDailyExpenseTotal();
        await updatePickupPaymentsTotal();
        await updateSalesmanPaymentsTotal();

        return pettyCash;
    } catch (error: any) {
        logger.error("Error initializing petty cash", {
            error: error.message,
        });

        throw error;
    }
};

export const updatePettyCashBalance = async (): Promise<void> => {
    const pettyCash = await PettyCashModel.findOne({ isDeleted: false });

    if (!pettyCash) {
        throw new Error("PETTY_CASH_NOT_FOUND");
    }

    const balanceAfterExpenses =
        pettyCash.pettyCashInHand -
        (pettyCash.dailyExpense +
            pettyCash.pickupPayments +
            pettyCash.salesmanPayments);

    await PettyCashModel.updateOne(
        { _id: pettyCash._id, isDeleted: false },
        { $set: { balanceAfterExpenses } },
    );

    logger.info("Petty cash balance updated", { balanceAfterExpenses });
};

export const updatePettyCashInHandTotal = async (): Promise<void> => {
    try {
        const result = await CreditNoteModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);

        const totalCreditNotes = result[0]?.total ?? 0;

        await PettyCashModel.updateOne(
            {
                isDeleted: false,
            },
            {
                $set: {
                    pettyCashInHand: totalCreditNotes,
                },
            },
        );

        await updatePettyCashBalance();
    } catch (error: any) {
        logger.error("Failed to update petty cash in hand", {
            error: error.message,
        });

        throw error;
    }
};

export const updateDailyExpenseTotal = async (): Promise<void> => {
    try {
        const result = await DailyExpenseModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                    status: true,
                    expenseType: {
                        $ne: "Pickup Assignment",
                    },
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);

        const totalDailyExpense = result[0]?.total ?? 0;

        const pettyCash = await PettyCashModel.findOne({
            isDeleted: false,
        });

        if (!pettyCash) {
            throw new Error("PETTY_CASH_NOT_FOUND");
        }

        await PettyCashModel.updateOne(
            {
                _id: pettyCash._id,
                isDeleted: false,
            },
            {
                $set: {
                    dailyExpense: totalDailyExpense,
                },
            },
        );

        await updatePettyCashBalance();
    } catch (error: any) {
        logger.error("Failed to update petty cash daily expense", {
            error: error.message,
        });

        throw error;
    }
};

export const updatePickupPaymentsTotal = async (): Promise<void> => {
    try {
        const result = await PickupAssignModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                    status: true,
                    paymentStatus: "Paid",
                    paidBy: {
                        $ne: null,
                    },
                },
            },
            {
                $lookup: {
                    from: UserModel.collection.name,
                    localField: "paidBy",
                    foreignField: "_id",
                    as: "paidByUser",
                },
            },
            {
                $unwind: "$paidByUser",
            },
            {
                $match: {
                    "paidByUser.isDeleted": false,
                    "paidByUser.status": true,
                },
            },
            {
                $lookup: {
                    from: RoleModel.collection.name,
                    localField: "paidByUser.role",
                    foreignField: "_id",
                    as: "paidByRole",
                },
            },
            {
                $unwind: "$paidByRole",
            },
            {
                $match: {
                    "paidByRole.roleName": "Pickup",
                    "paidByRole.isDeleted": false,
                    "paidByRole.status": true,
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);

        const totalPickupPayments = result[0]?.total ?? 0;

        const pettyCash = await PettyCashModel.findOne({
            isDeleted: false,
        });

        if (!pettyCash) {
            throw new Error("PETTY_CASH_NOT_FOUND");
        }

        await PettyCashModel.updateOne(
            {
                _id: pettyCash._id,
                isDeleted: false,
            },
            {
                $set: {
                    pickupPayments: totalPickupPayments,
                },
            },
        );

        await updatePettyCashBalance();

        logger.info("Pickup payments total updated", {
            totalPickupPayments,
        });
    } catch (error: any) {
        logger.error("Failed to update pickup payments", {
            error: error.message,
        });

        throw error;
    }
};

export const updateSalesmanPaymentsTotal = async (): Promise<void> => {
    try {
        const result = await CreditNoteModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                    status: true,
                    assigned: "Salesman",
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);

        const totalSalesmanPayments = result[0]?.total ?? 0;

        const pettyCash = await PettyCashModel.findOne({
            isDeleted: false,
        });

        if (!pettyCash) {
            throw new Error("PETTY_CASH_NOT_FOUND");
        }

        await PettyCashModel.updateOne(
            {
                _id: pettyCash._id,
                isDeleted: false,
            },
            {
                $set: {
                    salesmanPayments: totalSalesmanPayments,
                },
            },
        );

        logger.info("Salesman payments total updated", {
            totalSalesmanPayments,
        });
    } catch (error: any) {
        logger.error("Failed to update salesman payments", {
            error: error.message,
        });

        throw error;
    }
};

export const getPettyCashDetails = async () => {
    const pettyCash = await PettyCashModel.findOne({
        isDeleted: false,
    })
        .select(
            "pettyCashInHand balanceAfterExpenses pickupPayments dailyExpense salesmanPayments",
        )
        .lean();

    if (!pettyCash) {
        throw new Error("PETTY_CASH_NOT_FOUND");
    }

    return pettyCash;
};

export const getPickupPayments = async () => {
    try {
        const result = await PickupAssignModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                    status: true,
                    paymentStatus: "Paid",
                    paidBy: {
                        $ne: null,
                    },
                },
            },
            {
                $lookup: {
                    from: UserModel.collection.name,
                    localField: "paidBy",
                    foreignField: "_id",
                    as: "paidByUser",
                },
            },
            {
                $unwind: "$paidByUser",
            },
            {
                $match: {
                    "paidByUser.isDeleted": false,
                    "paidByUser.status": true,
                },
            },
            {
                $lookup: {
                    from: RoleModel.collection.name,
                    localField: "paidByUser.role",
                    foreignField: "_id",
                    as: "paidByRole",
                },
            },
            {
                $unwind: "$paidByRole",
            },
            {
                $match: {
                    "paidByRole.roleName": "Pickup",
                    "paidByRole.isDeleted": false,
                    "paidByRole.status": true,
                },
            },
            {
                $sort: {
                    createdAt: -1,
                },
            },
            {
                $facet: {
                    payments: [
                        {
                            $project: {
                                _id: 1,
                                lrNo: 1,
                                amount: 1,
                                paymentStatus: 1,
                                paidBy: {
                                    _id: "$paidByUser._id",
                                    name: "$paidByUser.name",
                                    email: "$paidByUser.email",
                                    mobileNumber: "$paidByUser.mobileNumber",
                                },
                                createdAt: 1,
                            },
                        },
                    ],
                    summary: [
                        {
                            $group: {
                                _id: null,
                                totalPickupPayments: {
                                    $sum: "$amount",
                                },
                                totalRecords: {
                                    $sum: 1,
                                },
                            },
                        },
                    ],
                },
            },
        ]);

        return {
            totalPickupPayments:
                result[0]?.summary[0]?.totalPickupPayments ?? 0,
            totalRecords:
                result[0]?.summary[0]?.totalRecords ?? 0,
            payments: result[0]?.payments ?? [],
        };
    } catch (error: any) {
        logger.error("Error fetching pickup payments", {
            error: error.message,
        });

        throw error;
    }
};

export const refreshPettyCashTotals = async (): Promise<void> => {
    try {
        logger.info("Starting petty cash refresh");

        await updatePettyCashInHandTotal();
        await updateDailyExpenseTotal();
        await updatePickupPaymentsTotal();
        await updateSalesmanPaymentsTotal();

        await updatePettyCashBalance();

        const updatedPettyCash = await PettyCashModel.findOne({
            isDeleted: false,
        }).lean();

        logger.info("Petty cash refresh completed", {
            pettyCashInHand: updatedPettyCash?.pettyCashInHand,
            dailyExpense: updatedPettyCash?.dailyExpense,
            pickupPayments: updatedPettyCash?.pickupPayments,
            salesmanPayments: updatedPettyCash?.salesmanPayments,
            balanceAfterExpenses: updatedPettyCash?.balanceAfterExpenses,
        });
    } catch (error: any) {
        logger.error("Petty cash refresh failed", {
            error: error.message,
        });

        throw error;
    }
};
export const getSalesmanPayments = async () => {
    try {
        const result = await CreditNoteModel.aggregate([
            {
                $match: {
                    isDeleted: false,
                    status: true,
                    assigned: "Salesman",
                    
                },
            },
            {
                $lookup: {
                    from: UserModel.collection.name,
                    localField: "salesman",
                    foreignField: "_id",
                    as: "salesmanDetails",
                },
            },
            {
                $unwind: {
                    path: "$salesmanDetails",
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $sort: {
                    createdAt: -1,
                },
            },
            {
                $facet: {
                    payments: [
                        {
                            $project: {
                                _id: 1,
                                amount: 1,
                                description: 1,
                                assigned: 1,
                                salesman: {
                                    $cond: [
                                        {
                                            $eq: ["$assigned", "Salesman"],
                                        },
                                        {
                                            _id: "$salesmanDetails._id",
                                            name: "$salesmanDetails.name",
                                            empId: "$salesmanDetails.empId",
                                            contact: "$salesmanDetails.contact",
                                            email: "$salesmanDetails.email",
                                        },
                                        null,
                                    ],
                                },
                                createdAt: 1,
                                updatedAt: 1,
                            },
                        },
                    ],
                    summary: [
                        {
                            $group: {
                                _id: null,
                                totalSalesmanPayments: {
                                    $sum: "$amount",
                                },
                                totalRecords: {
                                    $sum: 1,
                                },
                            },
                        },
                    ],
                },
            },
        ]);

        return {
            totalSalesmanPayments:
                result[0]?.summary[0]?.totalSalesmanPayments ?? 0,
            totalRecords:
                result[0]?.summary[0]?.totalRecords ?? 0,
            payments: result[0]?.payments ?? [],
        };
    } catch (error: any) {
        logger.error("Error fetching salesman payments", {
            error: error.message,
        });

        throw error;
    }
};