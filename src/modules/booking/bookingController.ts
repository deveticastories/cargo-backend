import { Request, Response } from "express";
import * as bookingService from "./bookingService.js";
import { message } from "../../constants/responseMessage.js";
import { RequestWithAuthData } from "../../@types/express";
import mongoose from "mongoose";

export const createBooking = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  if (!req.userId) {
    return res.status(401).json({
      success: false,
      message: message.UNAUTHORIZED,
    });
  }

  try {
    const bookingData = {
      ...req.body,
      createdBy: req.userId,
    };

    const booking =
      await bookingService.createBooking(bookingData);

    return res.status(201).json({
      success: true,
      message: message.BOOKING_CREATED,
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};

export const getAllBookings = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  if (!req.userId) {
    return res.status(401).json({
      success: false,
      message: message.UNAUTHORIZED,
    });
  }

  const packingStatus = req.query.packingStatus;
  const packageListStatus = req.query.packageListStatus;

  if (
    packingStatus !== undefined &&
    packingStatus !== "Ready to Ship" &&
    packingStatus !== "Repacking Required"
  ) {
    return res.status(400).json({
      success: false,
      message:
        "packingStatus must be Ready to Ship or Repacking Required",
    });
  }

  if (
    packageListStatus !== undefined &&
    packageListStatus !== "Added" &&
    packageListStatus !== "Pending"
  ) {
    return res.status(400).json({
      success: false,
      message:
        "packageListStatus must be Added or Pending",
    });
  }

  try {
    const result = await bookingService.getAllBookings(
      packingStatus as
      | "Ready to Ship"
      | "Repacking Required"
      | undefined,

      packageListStatus as
      | "Added"
      | "Pending"
      | undefined,
    );

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message:
        error?.message || "Failed to get bookings",
    });
  }
};

export const getBookingById = async (
  req: Request,
  res: Response,
) => {
  const { id } = req.params;

  if (typeof id !== "string") {
    return res.status(400).json({
      success: false,
      message: message.INVALID_BOOKING_ID,
    });
  }

  try {
    const booking =
      await bookingService.getBookingById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: message.BOOKING_NOT_FOUND,
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};

export const editBooking = async (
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
      message: message.INVALID_BOOKING_ID,
    });
  }

  try {
    const bookingData = {
      ...req.body,
      updatedBy: req.userId,
    };

    const booking =
      await bookingService.editBooking(
        id,
        bookingData,
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: message.BOOKING_NOT_FOUND,
      });
    }

    return res.status(200).json({
      success: true,
      message: message.BOOKING_UPDATED,
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};

export const deleteBooking = async (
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
      message: message.INVALID_BOOKING_ID,
    });
  }

  try {
    const booking =
      await bookingService.deleteBooking(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: message.BOOKING_NOT_FOUND,
      });
    }

    return res.status(200).json({
      success: true,
      message: message.BOOKING_DELETED,
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};

export const updateBookingStatus = async (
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
      message: message.INVALID_BOOKING_ID,
    });
  }

  if (typeof req.body.status !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "status must be a boolean",
    });
  }

  try {
    const booking =
      await bookingService.updateBookingStatus(
        id,
        req.body.status,
        req.userId.toString(),
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: message.BOOKING_NOT_FOUND,
      });
    }

    return res.status(200).json({
      success: true,
      message: message.BOOKING_STATUS_UPDATED,
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};

export const updatePackageListStatus = async (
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
      message: message.INVALID_BOOKING_ID,
    });
  }

  const allowedStatuses = ["Added", "Pending"];

  if (!allowedStatuses.includes(req.body.packageListStatus)) {
    return res.status(400).json({
      success: false,
      message:
        "packageListStatus must be Added or Pending",
    });
  }

  try {
    const booking =
      await bookingService.updatePackageListStatus(
        id,
        req.body.packageListStatus,
        req.userId.toString(),
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: message.BOOKING_NOT_FOUND,
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Package list status updated successfully",
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};

export const updateStuffStatus = async (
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
      message: message.INVALID_BOOKING_ID,
    });
  }

  const allowedStatuses = ["Pending", "Stuffed", "Ready to Stuff"];

  if (!allowedStatuses.includes(req.body.stuffStatus)) {
    return res.status(400).json({
      success: false,
      message:
        "stuffStatus must be Pending, Ready to Stuff or Stuffed",
    });
  }

  try {
    const booking =
      await bookingService.updateStuffStatus(
        id,
        req.body.stuffStatus,
        req.userId.toString(),
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: message.BOOKING_NOT_FOUND,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Stuff status updated successfully",
      booking,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};
export const getAllBookingsOutsideUAE = async (
  req: Request,
  res: Response,
) => {
  try {
    const bookings =
      await bookingService.getAllBookingsOutsideUAE();

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: bookings,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};
export const bulkUpdateBundleMark = async (
  req: RequestWithAuthData,
  res: Response,
) => {
  const updates = req.body;

  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: message.UNAUTHORIZED,
      });
    }

    if (!Array.isArray(updates) || updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a non-empty array",
      });
    }

    const seenBookingIds = new Set<string>();

    for (const item of updates) {
      if (
        !item ||
        typeof item.bookingId !== "string" ||
        !mongoose.Types.ObjectId.isValid(item.bookingId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Each item must contain a valid bookingId",
        });
      }

      if (seenBookingIds.has(item.bookingId)) {
        return res.status(400).json({
          success: false,
          message: `Duplicate bookingId: ${item.bookingId}`,
        });
      }

      seenBookingIds.add(item.bookingId);

      if (
        !Array.isArray(item.bundleMark) ||
        !item.bundleMark.every(
          (mark: unknown) =>
            typeof mark === "number" &&
            Number.isFinite(mark),
        )
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid bundleMark for booking ${item.bookingId}`,
        });
      }
    }

    const result =
      await bookingService.bulkUpdateBundleMark(updates);

    return res.status(200).json({
      success: true,
      message: "Bundle marks updated successfully",
      count: result.updatedBookings.length,
      bookings: result.updatedBookings,
    });
  } catch (error: any) {
    const isNotFound = error.message.startsWith("Bookings not found:");

    return res.status(isNotFound ? 404 : 500).json({
      success: false,
      message: error.message,
    });
  }
};