
import FollowUpCall, {
  FollowUpCallDocument,
  FollowUpStatus,
  CallOutcome,
} from "../../../models/followUpCallModel.js";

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
    .populate("customer")
    .populate("assignedTo", "name email contact")
    .populate("customerVisitAssignedTo", "name email contact")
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
    .populate("customer")
    .populate("assignedTo", "name email contact")
    .populate("customerVisitAssignedTo", "name email contact")
    .exec();
};

export interface FollowUpCallFilters {
  customer?: string;
  dailyVisit?: string;
  assignedTo?: string;
  customerVisitAssignedTo?: string;
  followUpStatus?: FollowUpStatus;
  callOutcome?: CallOutcome;
  fromDate?: Date;
  toDate?: Date;
}

export const getAllFollowUpCalls = async (
  filters: FollowUpCallFilters = {},
): Promise<FollowUpCallDocument[]> => {
  const query: Record<string, any> = {
    isDeleted: false,
  };

  if (filters.customer) {
    query.customer = filters.customer;
  }

  if (filters.dailyVisit) {
    query.dailyVisit = filters.dailyVisit;
  }

  if (filters.assignedTo) {
    query.assignedTo = filters.assignedTo;
  }

  if (filters.customerVisitAssignedTo) {
    query.customerVisitAssignedTo = filters.customerVisitAssignedTo;
  }

  if (filters.followUpStatus) {
    query.followUpStatus = filters.followUpStatus;
  }

  if (filters.callOutcome) {
    query.callOutcome = filters.callOutcome;
  }

  if (filters.fromDate || filters.toDate) {
    query.assignedDate = {};

    if (filters.fromDate) {
      query.assignedDate.$gte = filters.fromDate;
    }

    if (filters.toDate) {
      query.assignedDate.$lte = filters.toDate;
    }
  }

  return FollowUpCall.find(query)
    .populate("dailyVisit")
    .populate("customer")
    .populate("assignedTo", "name email contact")
    .populate("customerVisitAssignedTo", "name email contact")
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
    .populate("customer")
    .populate("assignedTo", "name email contact")
    .populate("customerVisitAssignedTo", "name email contact")
    .exec();
};
