import PettyCashModel from "../../models/pettyCashModel";
import DailyExpenseModel from "../../models/dailyExpenseModel";
import PickupAssignModel from "../../models/pickupAssignModel";
import User from "../../models/userModel";
import Role from "../../models/roleModel";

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
      });

      console.log("Petty cash initialized successfully");
    }

    return pettyCash;
  } catch (error) {
    console.error("Error initializing petty cash:", error);
    throw error;
  }
};
export const updateDailyExpenseTotal = async (): Promise<void> => {
  try {
    const result = await DailyExpenseModel.aggregate([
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

    const totalDailyExpense = result[0]?.total || 0;

    await PettyCashModel.updateOne(
      {
        isDeleted: false,
      },
      {
        $set: {
          dailyExpense: totalDailyExpense,
        },
      },
    );

  } catch (error) {
    console.error("Failed to update petty cash daily expense:", error);
    throw error;
  }
};
export const updatePickupPaymentsTotal = async (): Promise<void> => {
  try {
    const result = await PickupAssignModel.aggregate([
      {
        $match: {
          isDeleted: false,
          paymentStatus: "Paid",
          paidBy: { $ne: null },
        },
      },
      {
        $lookup: {
          from: User.collection.name,
          localField: "paidBy",
          foreignField: "_id",
          as: "paidByUser",
        },
      },
      {
        $unwind: "$paidByUser",
      },
      {
        $lookup: {
          from: Role.collection.name,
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
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const totalPickupPayments = result[0]?.total || 0;

    await PettyCashModel.updateOne(
      { isDeleted: false },
      {
        $set: {
          pickupPayments: totalPickupPayments,
        },
      },
    );
  } catch (error) {
    console.error("Failed to update pickup payments:", error);
    throw error;
  }
};