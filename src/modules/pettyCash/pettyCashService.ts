import PettyCashModel from "../../models/pettyCashModel";

export const initializePettyCash = async () => {
  try {
    let pettyCash = await PettyCashModel.findOne({ isDeleted: false });

    if (!pettyCash) {
      pettyCash = await PettyCashModel.create({
        pettyCashBalance: 0,
        balanceAfterExpenses: 0,
      });

      console.log("Petty cash initialized successfully");
    }

    return pettyCash;
  } catch (error) {
    console.error("Error initializing petty cash:", error);
    throw error;
  }
};