import { BookingDocument } from "../../models/bookingModel.js";
import { sendBookingWhatsAppNotification, sendPackageListAddedWhatsAppNotification, sendStuffedWhatsAppNotification } from "../../utils/bookingWhatsAppService.js";
import logger from "../../utils/logger.js";
import * as bookingRepository from "./bookingRepository.js";



export const createBooking = async (
  bookingData: Partial<BookingDocument>,
): Promise<BookingDocument> => {
  try {
    if (
      bookingData.pickupVia === "Pickup Partner" &&
      !bookingData.pickupOption &&
      !bookingData.pickupPartner
    ) {
      throw new Error(
        "Either pickupOption (pickup assign) or pickupPartner is required when pickupVia is 'Pickup Partner'",
      );
    }

    const lastBooking =
      await bookingRepository.getLastBooking();

    let nextNumber = 1;

    if (lastBooking?.bookingId) {
      const lastNumber = parseInt(
        lastBooking.bookingId.replace(/^[A-Z]+-/, ""),
        10,
      );

      if (!isNaN(lastNumber)) {
        nextNumber = lastNumber + 1;
      }
    }

    const bookingId = `INT-${String(nextNumber).padStart(4, "0")}`;

    const bundleCount = bookingData.bundleCount ?? 0;

    const packingStatus =
      bookingData.packingStatus ?? "Repacking Required";

    const bundle =
      packingStatus === "Ready to Ship"
        ? bundleCount
        : null;

    const totalBrandHandlingCharge =
      bookingData.productType === "Branded"
        ? (bookingData.brandHandlingCharge ?? 0) * bundleCount
        : 0;

    const totalBundleHandlingCharge =
      bundleCount < 5
        ? (bookingData.bundleHandlingCharge ?? 0) * bundleCount
        : 0;

    const booking = await bookingRepository.create({
      ...bookingData,
      bookingId,
      packingStatus,
      bundleCount,
      bundle,
      totalBrandHandlingCharge,
      totalBundleHandlingCharge,
    });

    try {
      await sendBookingWhatsAppNotification(booking);
    } catch (error: any) {
      logger.error(
        `Booking WhatsApp notification failed for ${booking.bookingId}: ${error?.message || "Unknown WhatsApp error"
        }`,
      );
    }

    return booking;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to create booking",
    );
  }
};

export const getAllBookings = async (
  packingStatus?: "Ready to Ship" | "Repacking Required",
  packageListStatus?: "Added" | "Pending",
) => {
  try {
    const bookings = await bookingRepository.getAllBookings(
      packingStatus,
      packageListStatus,
    );

    let bundle = 0;
    let box = 0;
    let cbm = 0;
    let kg = 0;

    let addedPackageListCount = 0;

    for (const booking of bookings) {
      const quantity = booking.bundleCount || 0;

      if (booking.packageListStatus === "Added") {
        addedPackageListCount++;
      }

      switch (booking.bundleType) {
        case "Bundle":
          bundle += booking.bundle || 0;
          break;

        case "Box":
          box += quantity;
          break;

        case "CBM":
          cbm += quantity;
          break;

        case "KG":
          kg += quantity;
          break;
      }
    }

    return {
      totalBookings: bookings.length,
      bookingList: bookings,
      addedPackageListCount,
      bundle,
      box,
      cbm,
      kg,
    };
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to get bookings",
    );
  }
};
export const getBookingById = async (
  id: string,
): Promise<BookingDocument | null> => {
  try {
    return await bookingRepository.findById(id);
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to get booking",
    );
  }
};

export const editBooking = async (
  id: string,
  bookingData: Partial<BookingDocument>,
): Promise<BookingDocument | null> => {
  try {
    const existingBooking =
      await bookingRepository.findById(id);

    if (!existingBooking) {
      throw new Error("Booking not found");
    }

    const bundleCount =
      bookingData.bundleCount ?? existingBooking.bundleCount;

    const productType =
      bookingData.productType ?? existingBooking.productType;

    const brandHandlingCharge =
      bookingData.brandHandlingCharge ??
      existingBooking.brandHandlingCharge ??
      0;

    const bundleHandlingCharge =
      bookingData.bundleHandlingCharge ??
      existingBooking.bundleHandlingCharge ??
      0;

    const packingStatus =
      bookingData.packingStatus ??
      existingBooking.packingStatus;

    let bundle = existingBooking.bundle;

    if (packingStatus === "Ready to Ship") {
      bundle = bundleCount;
    } else if (
      packingStatus === "Repacking Required" &&
      existingBooking.packingStatus !== "Repacking Required"
    ) {
      bundle = null;
    }

    const totalBrandHandlingCharge =
      productType === "Branded"
        ? brandHandlingCharge * bundleCount
        : 0;

    const totalBundleHandlingCharge =
      bundleCount < 5
        ? bundleHandlingCharge * bundleCount
        : 0;

    const booking =
      await bookingRepository.updateById(id, {
        ...bookingData,
        bundleCount,
        bundle,
        packingStatus,
        totalBrandHandlingCharge,
        totalBundleHandlingCharge,
      });

    if (!booking) {
      throw new Error("Booking not found");
    }

    return booking;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to update booking",
    );
  }
};
export const deleteBooking = async (
  id: string,
): Promise<BookingDocument | null> => {
  try {
    const booking =
      await bookingRepository.deleteBooking(id);

    if (!booking) {
      throw new Error("Booking not found");
    }

    return booking;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to delete booking",
    );
  }
};

export const updateBookingStatus = async (
  id: string,
  status: boolean,
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  try {
    const booking =
      await bookingRepository.changeBookingStatus(
        id,
        status,
        updatedBy,
      );

    if (!booking) {
      throw new Error("Booking not found");
    }

    return booking;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to update booking status",
    );
  }
};
export const updatePackageListStatus = async (
  id: string,
  packageListStatus: "Added" | "Pending",
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  try {
    const booking = await bookingRepository.changePackageListStatus(
      id,
      packageListStatus,
      updatedBy,
    );

    if (!booking) {
      throw new Error("Booking not found");
    }

    return booking;
  } catch (error: any) {
    throw new Error(
      error?.message || "Failed to update package list status",
    );
  }
};
export const updateStuffStatus = async (
  id: string,
  stuffStatus: "Pending" | "Stuffed" | "Ready to Stuff",
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  try {

    const booking = await bookingRepository.changeStuffStatus(
      id,
      stuffStatus,
      updatedBy,
    );

    console.log("Booking Found:", !!booking);

    if (!booking) {
      throw new Error("Booking not found");
    }



    if (stuffStatus === "Stuffed") {
      console.log("Stuff status is Stuffed. Sending WhatsApp notification...");

      await sendStuffedWhatsAppNotification(booking);

    } else {
      console.log("WhatsApp notification skipped. Status:", stuffStatus);
    }


    return booking;
  } catch (error: any) {


    throw new Error(
      error?.message || "Failed to update stuffing status",
    );
  }
};
export const getAllBookingsOutsideUAE = async () => {
  return await bookingRepository.findAllContainersStuffedOutsideUAE();
};
export const bulkUpdateBundleMark = async (
  updates: bookingRepository.BulkBundleMarkInput[],
): Promise<{
  updatedBookings: BookingDocument[];
  missingBookingIds: string[];
}> => {
  logger.info("Bulk updating booking bundle marks", {
    count: updates.length,
  });

  const result =
    await bookingRepository.bulkUpdateBundleMark(updates);

  if (result.missingBookingIds.length > 0) {
    throw new Error(
      `Bookings not found: ${result.missingBookingIds.join(", ")}`,
    );
  }

  logger.info("Booking bundle marks bulk updated successfully", {
    count: result.updatedBookings.length,
  });

  return result;
};
