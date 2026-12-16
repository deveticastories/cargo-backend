import mongoose from "mongoose";
import DailyExpense, {
  DailyExpenseDocument,
} from "../../models/dailyExpenseModel.js";

const userPopulate = [
  {
    path: "createdBy",
    select: "name empId contact email",
    populate: {
      path: "role",
      select: "roleName modules",
    },
  },
  {
    path: "updatedBy",
    select: "name empId contact email",
    populate: {
      path: "role",
      select: "roleName modules",
    },
  },
];

export const create = async (
  data: Partial<DailyExpenseDocument>,
  session?: mongoose.ClientSession,
): Promise<DailyExpenseDocument> => {
  const expense = new DailyExpense(data);
  await expense.save({ session });
  await expense.populate(userPopulate);
  return expense;
};

export const findById = async (
  id: string,
  session?: mongoose.ClientSession,
): Promise<DailyExpenseDocument | null> => {
  return DailyExpense.findOne({
    _id: id,
    isDeleted: false,
  })
    .populate(userPopulate)
    .session(session ?? null)
    .exec();
};

export const findByReference = async (
  referenceId: mongoose.Types.ObjectId,
): Promise<DailyExpenseDocument | null> => {
  return DailyExpense.findOne({
    referenceType: "PickupAssign",
    referenceId,
    isDeleted: false,
  })
    .populate(userPopulate)
    .exec();
};

export const getAllDailyExpenses = async (
  session?: mongoose.ClientSession,
): Promise<DailyExpenseDocument[]> => {
  return DailyExpense.find({ isDeleted: false })
    .populate(userPopulate)
    .sort({ date: -1, createdAt: -1 })
    .session(session ?? null)
    .exec();
};

export const updateById = async (
  id: string,
  data: Partial<DailyExpenseDocument>,
  session?: mongoose.ClientSession,
): Promise<DailyExpenseDocument | null> => {
  return DailyExpense.findOneAndUpdate(
    { _id: id, isDeleted: false },
    {
      $set: {
        ...data,
        userUpdatedDate: new Date(),
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
      session,
    },
  )
    .populate(userPopulate)
    .exec();
};

export const deleteDailyExpense = async (
  id: string,
  deletedBy?: mongoose.Types.ObjectId,
  session?: mongoose.ClientSession,
): Promise<DailyExpenseDocument | null> => {
  const updateData: Record<string, unknown> = {
    isDeleted: true,
    deletedAt: new Date(),
  };

  if (deletedBy) {
    updateData.deletedBy = deletedBy;
  }

  return DailyExpense.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { $set: updateData },
    {
      returnDocument: "after",
      session,
    },
  )
    .populate(userPopulate)
    .exec();
};

export const updateAmountByReference = async (
  referenceId: mongoose.Types.ObjectId,
  amount: number,
  updatedBy: string,
) => {
  return DailyExpense.findOneAndUpdate(
    {
      referenceType: "PickupAssign",
      referenceId,
      isDeleted: false,
    },
    {
      $set: {
        amount,
        updatedBy: new mongoose.Types.ObjectId(updatedBy),
        userUpdatedDate: new Date(),
      },
    },
    {
      new: true,
    },
  )
    .populate(userPopulate)
    .exec();
};