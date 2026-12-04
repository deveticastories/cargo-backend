
import { Response } from "express";
import * as dailyVisitService from "./dailyVisitService.js";
import { RequestWithAuthData } from "../../../@types/express.js";
import { message } from "../../../constants/responseMessage.js";


export const createDailyVisit = async (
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

    const visitData = {
      ...req.body,
    };

    const createdVisit =
      await dailyVisitService.createDailyVisit(
        visitData,
        req.userId,
      );

    return res.status(201).json({
      success: true,
      message: "Daily visit created successfully",
      dailyVisit: createdVisit,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const editDailyVisit = async (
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
      message: "Invalid daily visit ID",
    });
  }

  try {
    const existingVisit =
      await dailyVisitService.getDailyVisitById(id);

    if (!existingVisit) {
      return res.status(404).json({
        success: false,
        message: "Daily visit not found",
      });
    }

    const visitData = {
      ...req.body,
    };

    const updatedVisit =
      await dailyVisitService.updateDailyVisit(
        id,
        visitData,
        req.userId,
      );

    return res.status(200).json({
      success: true,
      message: "Daily visit updated successfully",
      dailyVisit: updatedVisit,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteDailyVisit = async (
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
        message: "Invalid daily visit ID",
      });
    }

    const deletedVisit =
      await dailyVisitService.deleteDailyVisit(
        id,
        req.userId,
      );

    if (!deletedVisit) {
      return res.status(404).json({
        success: false,
        message: "Daily visit not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Daily visit deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getDailyVisitById = async (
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
        message: "Invalid daily visit ID",
      });
    }

    const dailyVisit =
      await dailyVisitService.getDailyVisitById(id);

    if (!dailyVisit) {
      return res.status(404).json({
        success: false,
        message: "Daily visit not found",
      });
    }

    return res.status(200).json({
      success: true,
      dailyVisit,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getAllDailyVisits = async (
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

    const dailyVisits = await dailyVisitService.getAllDailyVisits({
      fromDate: req.query.fromDate as string,
      toDate: req.query.toDate as string,
      salesman: req.query.salesman as string,
      shipmentCategory: req.query.shipmentCategory as string,
      positionPossibility: req.query.positionPossibility as string,
      search: req.query.search as string,
      sortBy: req.query.sortBy as string,
    });

    return res.status(200).json({
      success: true,
      dailyVisits,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};