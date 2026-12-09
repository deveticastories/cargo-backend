
import mongoose from "mongoose";
import PickupAssign, {
  PickupAssignDocument,
} from "../../models/pickupAssignModel";
import UserModel from "../../models/userModel";
import RoleModel from "../../models/roleModel";

const populatePickupAssign = (query: any) => {
  return query
    .populate("transport")
    .populate("sender").populate("receiver");
};

export const create = async (
  pickupAssignData: Partial<PickupAssignDocument>,
): Promise<PickupAssignDocument> => {
  const pickupAssign = new PickupAssign(pickupAssignData);
  return await pickupAssign.save();
};

export const findById = async (
  id: string,
): Promise<PickupAssignDocument | null> => {
  return populatePickupAssign(
    PickupAssign.findOne({
      _id: id,
      isDeleted: false,
    }),
  ).exec();
};

export const updateById = async (
  id: string,
  updateData: Partial<PickupAssignDocument>,
): Promise<PickupAssignDocument | null> => {
  return populatePickupAssign(
    PickupAssign.findOneAndUpdate(
      {
        _id: id,
        isDeleted: false,
      },
      { $set: updateData },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ),
  ).exec();
};

export const getAllPickupAssigns = async (): Promise<
  PickupAssignDocument[]
> => {
  return populatePickupAssign(
    PickupAssign.find({
      isDeleted: false,
    }).sort({ createdAt: -1 }),
  ).exec();
};

export const deletePickupAssign = async (
  pickupAssignId: string,
): Promise<PickupAssignDocument | null> => {
  return populatePickupAssign(
    PickupAssign.findOneAndUpdate(
      {
        _id: pickupAssignId,
        isDeleted: false,
      },
      {
        $set: {
          isDeleted: true,
          deletedAt: new Date(),
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ),
  ).exec();
};

export const changePickupAssignStatus = async (
  id: string,
  status: boolean,
  updatedBy?: string,
): Promise<PickupAssignDocument | null> => {
  return populatePickupAssign(
    PickupAssign.findOneAndUpdate(
      {
        _id: id,
        isDeleted: false,
      },
      {
        $set: {
          status,
          updatedBy,
          updatedAt: new Date(),
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ),
  ).exec();
};

export const findByLrNo = async (
  lrNo: string,
): Promise<PickupAssignDocument | null> => {
  return populatePickupAssign(
    PickupAssign.findOne({
      lrNo: lrNo.trim(),
      isDeleted: false,
    }),
  ).exec();
};

export const changePaymentStatus = async (
  id: string,
  paymentStatus: "Unpaid" | "Paid",
  updatedBy: string,
): Promise<PickupAssignDocument | null> => {
  return PickupAssign.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: {
        paymentStatus,
        updatedBy: new mongoose.Types.ObjectId(updatedBy),
        ...(paymentStatus === "Paid"
          ? { paidBy: new mongoose.Types.ObjectId(updatedBy) }
          : { paidBy: null }),
      },
    },
    {
      new: true,
      runValidators: true,
    },
  ).exec();
};
export const markCollected = async (
  id: string,
  collectedBundle: number,
  updatedBy?: string,
): Promise<PickupAssignDocument | null> => {
  return populatePickupAssign(
    PickupAssign.findOneAndUpdate(
      {
        _id: id,
        isDeleted: false,
      },
      {
        $set: {
          pickupStatus: "Collected",
          collectedBundle,
          updatedBy,
          updatedAt: new Date(),
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ),
  ).exec();
};
export const getPickupPayments = async () => {
    const result = await PickupAssign.aggregate([
        {
            $match: {
                isDeleted: false,
                status: true,
                paymentStatus: "Paid",
                paidBy: { $ne: null },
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
};