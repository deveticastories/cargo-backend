import Booking, {
  BookingDocument,
} from "../../models/bookingModel";

export const create = async (
  bookingData: Partial<BookingDocument>,
): Promise<BookingDocument> => {
  const booking = new Booking(bookingData);

  return await booking.save();
};

export const findById = async (
  id: string,
): Promise<BookingDocument | null> => {
  return Booking.findOne({
    _id: id,
    isDeleted: false,
  })
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};

export const updateById = async (
  id: string,
  updateData: Partial<BookingDocument>,
): Promise<BookingDocument | null> => {
  return Booking.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: updateData,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  )
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};

export const getAllBookings = async (
  packingStatus?: "Ready to Ship" | "Repacking Required",
  packageListStatus?: "Added" | "Pending",
): Promise<BookingDocument[]> => {
  const filter: Record<string, any> = {
    isDeleted: false,
  };

  if (packingStatus) {
    filter.packingStatus = packingStatus;
  }

  if (packageListStatus) {
    filter.packageListStatus = packageListStatus;
  }

  return Booking.find(filter)
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .sort({ createdAt: -1 })
    .exec();
};

export const deleteBooking = async (
  id: string,
): Promise<BookingDocument | null> => {
  return Booking.findOneAndUpdate(
    {
      _id: id,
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
    },
  )
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};

export const changeBookingStatus = async (
  id: string,
  status: boolean,
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  return Booking.findOneAndUpdate(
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
  )
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};

export const findByBookingId = async (
  bookingId: string,
): Promise<BookingDocument | null> => {
  return Booking.findOne({
    bookingId: bookingId.trim(),
    isDeleted: false,
  })
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};

export const getLastBooking = async (): Promise<BookingDocument | null> => {
  // Include soft-deleted records: they still hold their bookingId in the
  // unique index, so skipping them would reissue a taken ID (E11000).
  // "INT-" is the current prefix; "BKG-" matches IDs issued before the rename.
  return Booking.findOne({
    bookingId: /^(INT|BKG)-\d+$/,
  })
    .sort({ createdAt: -1 })
    .exec();
};
export const changePackageListStatus = async (
  id: string,
  packageListStatus: "Added" | "Pending",
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  return Booking.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: {
        packageListStatus,
        updatedBy,
        updatedAt: new Date(),
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  )
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};

export const changeStuffStatus = async (
  id: string,
  stuffStatus: "Pending" | "Stuffed" | "Ready to Stuff",
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  return Booking.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: {
        stuffStatus,
        updatedBy,
        updatedAt: new Date(),
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  )
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};
export const changePackingStatus = async (
  id: string,
  packingStatus:
    | "Ready to Ship"
    | "Repacking Required",
  updatedBy?: string,
): Promise<BookingDocument | null> => {
  const bundle =
    packingStatus === "Ready to Ship"
      ? undefined
      : null;

  return Booking.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: {
        packingStatus,
        ...(packingStatus === "Repacking Required"
          ? { bundle: null }
          : {}),
        updatedBy,
        updatedAt: new Date(),
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  )
    .populate("sender")
    .populate("receiver")
    .populate("pickupOption")
    .populate("pickupPartner")
    .exec();
};


import BookingModel from "../../models/bookingModel";

export const findAllBookingsOutsideUAE = async () => {
  return BookingModel.aggregate([
    // 1. Find active bookings that are Stuffed
    {
      $match: {
        isDeleted: false,
        stuffStatus: "Stuffed",
      },
    },

    // 2. Join stuffing collection
    {
      $lookup: {
        from: "stuffings",
        localField: "_id",
        foreignField: "bookings",
        as: "stuffingDetails",
      },
    },

    // 3. Unwind stuffing details
    {
      $unwind: "$stuffingDetails",
    },

    // 4. Join container collection
    {
      $lookup: {
        from: "containers",
        localField: "stuffingDetails.container",
        foreignField: "_id",
        as: "containerDetails",
      },
    },

    // 5. Unwind container details
    {
      $unwind: "$containerDetails",
    },

    // 6. Only active containers
    {
      $match: {
        "containerDetails.isDeleted": false,
      },
    },

    // 7. Join receiver customer
    {
      $lookup: {
        from: "customers",
        localField: "receiver",
        foreignField: "_id",
        as: "receiverDetails",
      },
    },

    // 8. Unwind receiver
    {
      $unwind: "$receiverDetails",
    },

    // 9. Validate receiver
    {
      $match: {
        "receiverDetails.isDeleted": false,
        "receiverDetails.customerType": "Receiver",
      },
    },

    // 10. Join receiver country
    {
      $lookup: {
        from: "countries",
        localField: "receiverDetails.country",
        foreignField: "_id",
        as: "receiverCountry",
      },
    },

    // 11. Unwind country
    {
      $unwind: "$receiverCountry",
    },

    // 12. Exclude UAE
    {
      $match: {
        "receiverCountry.name": {
          $not: /^UAE$|^United Arab Emirates$/i,
        },
      },
    },

    // 13. Join sender customer
    {
      $lookup: {
        from: "customers",
        localField: "sender",
        foreignField: "_id",
        as: "senderDetails",
      },
    },

    // 14. Unwind sender (optional)
    {
      $unwind: {
        path: "$senderDetails",
        preserveNullAndEmptyArrays: true,
      },
    },

    // 15. Validate sender when available
    {
      $match: {
        $or: [
          {
            senderDetails: null,
          },
          {
            "senderDetails.customerType": "Sender",
          },
        ],
      },
    },

    // 16. Group by booking to avoid duplicates
    {
      $group: {
        _id: "$_id",
        booking: {
          $first: "$$ROOT",
        },
      },
    },

    // 17. Restore booking document
    {
      $replaceRoot: {
        newRoot: "$booking",
      },
    },

    // 18. Sort newest first
    {
      $sort: {
        date: -1,
      },
    },
  ]);
};