import FollowUpCall,{ FollowUpCallDocument } from "../../../models/followUpCallModel";


export const create = async (
  followUpData: Partial<FollowUpCallDocument>,
): Promise<FollowUpCallDocument> => {
  const followUp = new FollowUpCall(followUpData);

  return await followUp.save();
};

export const findById = async (
  id: string,
): Promise<FollowUpCallDocument | null> => {
  return FollowUpCall.findById(id)
    .where({ isDeleted: false })
    .populate("dailyVisit")
    .populate("assignedTo", "name email mobile")
    .exec();
};

export const updateById = async (
  id: string,
  updateData: Partial<FollowUpCallDocument>,
): Promise<FollowUpCallDocument | null> => {
  return FollowUpCall.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: updateData,
    },
    {
      new: true,
      runValidators: true,
    },
  )
    .populate("dailyVisit")
    .populate("assignedTo", "name email mobile")
    .exec();
};

export const getAllFollowUpCalls = async (): Promise<
  FollowUpCallDocument[]
> => {
  return FollowUpCall.find({ isDeleted: false })
    .populate("dailyVisit")
    .populate("assignedTo", "name email mobile")
    .sort({ assignedDate: -1, createdAt: -1 })
    .exec();
};

export const deleteFollowUpCall = async (
  followUpId: string,
): Promise<FollowUpCallDocument | null> => {
  return FollowUpCall.findOneAndUpdate(
    {
      _id: followUpId,
      isDeleted: false,
    },
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    },
    {
      new: true,
    },
  ).exec();
};

export const changeFollowUpStatus = async (
  id: string,
  updatedData: Partial<FollowUpCallDocument>,
): Promise<FollowUpCallDocument | null> => {
  return FollowUpCall.findOneAndUpdate(
    { _id: id, isDeleted: false },
    {
      $set: {
        followUpStatus: updatedData.followUpStatus,
        ...(updatedData.followUpStatus === "Completed"
          ? { completedDate: new Date() }
          : {}),
      },
    },
    { new: true, runValidators: true },
  )
    .populate("dailyVisit")
    .populate("assignedTo", "name email mobile")
    .exec();
};
