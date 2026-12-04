import { FollowUpCallDocument, FollowUpStatus } from "../../../models/followUpCallModel.js";
import logger from "../../../utils/logger.js";

import * as followUpCallRepository from "./followUpCallRepository.js";

export const createFollowUpCall = async (
  followUpData: Partial<FollowUpCallDocument>,
): Promise<FollowUpCallDocument> => {
  try {
    logger.info("Creating a new follow-up call", {
      followUpData,
    });

    const newFollowUpCall =
      await followUpCallRepository.create(followUpData);

    logger.info("Follow-up call created successfully", {
      followUpCallId: newFollowUpCall._id,
    });

    return newFollowUpCall;
  } catch (error: any) {
    logger.error("Error creating follow-up call", {
      error: error.message,
    });

    throw new Error(error.message);
  }
};

export const editFollowUpCall = async (
  followUpCallId: string,
  followUpData: Partial<FollowUpCallDocument>,
): Promise<FollowUpCallDocument | null> => {
  try {
    logger.info(
      `Editing follow-up call with ID ${followUpCallId}`,
      { followUpData },
    );

    const updatedFollowUpCall =
      await followUpCallRepository.updateById(
        followUpCallId,
        followUpData,
      );

    if (!updatedFollowUpCall) {
      throw new Error(
        `Follow-up call with ID ${followUpCallId} not found`,
      );
    }

    logger.info("Follow-up call updated successfully", {
      followUpCallId: updatedFollowUpCall._id,
    });

    return updatedFollowUpCall;
  } catch (error: any) {
    logger.error("Error updating follow-up call", {
      followUpCallId,
      error: error.message,
    });

    throw new Error(error.message);
  }
};

export interface GetFollowUpCallFilters {
  customer?: string;
  dailyVisit?: string;
  assignedTo?: string;
  followUpStatus?: FollowUpStatus;
  fromDate?: Date;
  toDate?: Date;
}

export const getAllFollowUpCalls = async (
  filters: GetFollowUpCallFilters = {},
): Promise<FollowUpCallDocument[]> => {
  try {
    logger.info("Getting follow-up calls", { filters });

    const followUpCalls =
      await followUpCallRepository.getAllFollowUpCalls(filters);

    logger.info("Follow-up calls retrieved successfully", {
      count: followUpCalls.length,
    });

    return followUpCalls;
  } catch (error: any) {
    logger.error("Error getting follow-up calls", {
      error: error.message,
    });

    throw new Error(error.message);
  }
};

export const getFollowUpCallById = async (
  id: string,
): Promise<FollowUpCallDocument | null> => {
  logger.info(`Getting follow-up call with ID ${id}`);

  return followUpCallRepository.findById(id);
};

export const deleteFollowUpCall = async (
  followUpCallId: string,
): Promise<FollowUpCallDocument | null> => {
  try {
    logger.info(
      `Deleting follow-up call with ID ${followUpCallId}`,
    );

    const deletedFollowUpCall =
      await followUpCallRepository.deleteFollowUpCall(
        followUpCallId,
      );

    if (!deletedFollowUpCall) {
      throw new Error(
        `Follow-up call with ID ${followUpCallId} not found`,
      );
    }

    logger.info("Follow-up call deleted successfully", {
      followUpCallId,
    });

    return deletedFollowUpCall;
  } catch (error: any) {
    logger.error("Error deleting follow-up call", {
      followUpCallId,
      error: error.message,
    });

    throw new Error(error.message);
  }
};

export const updateFollowUpCallStatus = async (
  id: string,
  updatedData: Partial<FollowUpCallDocument>,
): Promise<FollowUpCallDocument | null> => {
  try {
    logger.info(
      `Updating follow-up status for ID ${id} to ${updatedData.followUpStatus}`,
    );

    const updatedFollowUpCall =
      await followUpCallRepository.changeFollowUpStatus(
        id,
        updatedData,
      );

    if (!updatedFollowUpCall) {
      throw new Error(
        `Follow-up call with ID ${id} not found`,
      );
    }

    logger.info("Follow-up status updated successfully", {
      followUpCallId: id,
      followUpStatus: updatedData.followUpStatus,
    });

    return updatedFollowUpCall;
  } catch (error: any) {
    logger.error("Error updating follow-up status", {
      followUpCallId: id,
      error: error.message,
    });

    throw new Error(error.message);
  }
};