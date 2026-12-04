import { Response } from "express";
import * as followUpCallService from "./followUpCallService.js";
import { message } from "../../../constants/responseMessage.js";
import { RequestWithAuthData } from "../../../@types/express.js";

export const createFollowUpCall = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: message.UNAUTHORIZED,
      });
    }

    const followUpData = {
      ...req.body,
    };

    const createdFollowUpCall =
      await followUpCallService.createFollowUpCall(
        followUpData,
      );

    return res.status(201).json({
      success: true,
      message: "Follow-up call created successfully",
      followUpCall: createdFollowUpCall,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const editFollowUpCall = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  const { id } = req.params;

  if (!req.userId) {
    return res.status(401).json({
      success: false,
      message: message.UNAUTHORIZED,
    });
  }

  if (typeof id !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid follow-up call ID",
    });
  }

  try {
    const existingFollowUpCall =
      await followUpCallService.getFollowUpCallById(id);

    if (!existingFollowUpCall) {
      return res.status(404).json({
        success: false,
        message: "Follow-up call not found",
      });
    }

    const followUpData = {
      ...req.body,
    };

    const updatedFollowUpCall =
      await followUpCallService.editFollowUpCall(
        id,
        followUpData,
      );

    return res.status(200).json({
      success: true,
      message: "Follow-up call updated successfully",
      followUpCall: updatedFollowUpCall,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteFollowUpCall = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  const { id } = req.params;

  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: message.UNAUTHORIZED,
      });
    }

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid follow-up call ID",
      });
    }

    const deletedFollowUpCall =
      await followUpCallService.deleteFollowUpCall(id);

    if (!deletedFollowUpCall) {
      return res.status(404).json({
        success: false,
        message: "Follow-up call not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Follow-up call deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getFollowUpCallById = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  const { id } = req.params;

  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: message.UNAUTHORIZED,
      });
    }

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid follow-up call ID",
      });
    }

    const followUpCall =
      await followUpCallService.getFollowUpCallById(id);

    if (!followUpCall) {
      return res.status(404).json({
        success: false,
        message: "Follow-up call not found",
      });
    }

    return res.status(200).json({
      success: true,
      followUpCall,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllFollowUpCalls = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: message.UNAUTHORIZED,
      });
    }

    const followUpCalls =
      await followUpCallService.getAllFollowUpCalls();

    return res.status(200).json({
      success: true,
      followUpCalls,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateFollowUpCallStatus = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  const { id } = req.params;

  if (!req.userId) {
    return res.status(401).json({
      success: false,
      message: message.UNAUTHORIZED,
    });
  }

  if (typeof id !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid follow-up call ID",
    });
  }

  try {
    const updatedFollowUpCall =
      await followUpCallService.updateFollowUpCallStatus(
        id,
        req.body,
      );

    if (!updatedFollowUpCall) {
      return res.status(404).json({
        success: false,
        message: "Follow-up call not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Follow-up status updated successfully",
      followUpCall: updatedFollowUpCall,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};