import mongoose from "mongoose";
import Booking, {
  BookingDocument,
} from "../../models/bookingModel";
import ContainerModel from "../../models/containerModel";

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



export const findAllContainersStuffedOutsideUAE = async () => {
  try {
    const result = await ContainerModel.aggregate([
      // 1. Find stuffed containers
      {
        $match: {
          isDeleted: false,
          containerStatus: "Stuffed",
        },
      },

      // 2. Find stuffing details
      {
        $lookup: {
          from: "stuffings",
          localField: "_id",
          foreignField: "container",
          as: "stuffingDetails",
        },
      },

      {
        $unwind: "$stuffingDetails",
      },

      // 3. Exclude deleted stuffing documents
      {
        $match: {
          "stuffingDetails.isDeleted": false,
        },
      },

      // 4. Get bookings
      {
        $lookup: {
          from: "bookings",
          localField: "stuffingDetails.bookings",
          foreignField: "_id",
          as: "bookings",
        },
      },

      {
        $unwind: "$bookings",
      },

      // 5. Only active, stuffed bookings
      {
        $match: {
          "bookings.isDeleted": false,
          "bookings.stuffStatus": "Stuffed",
        },
      },

      // 6. Get receiver
      {
        $lookup: {
          from: "customers",
          localField: "bookings.receiver",
          foreignField: "_id",
          as: "receiverDetails",
        },
      },

      {
        $unwind: "$receiverDetails",
      },

      // 7. Validate receiver
      {
        $match: {
          "receiverDetails.isDeleted": false,
          "receiverDetails.customerType": "Receiver",
        },
      },

      // 8. Get receiver country
      // Customer country is stored as a STRING
      {
        $lookup: {
          from: "countries",
          localField: "receiverDetails.country",
          foreignField: "name",
          as: "receiverCountry",
        },
      },

      {
        $unwind: "$receiverCountry",
      },

      // 9. Exclude deleted countries and UAE
      {
        $match: {
          "receiverCountry.isDeleted": false,
          "receiverCountry.name": {
            $not: /^UAE$|^United Arab Emirates$/i,
          },
        },
      },

      // 10. Get sender
      {
        $lookup: {
          from: "customers",
          localField: "bookings.sender",
          foreignField: "_id",
          as: "senderDetails",
        },
      },

      {
        $unwind: {
          path: "$senderDetails",
          preserveNullAndEmptyArrays: true,
        },
      },

      // 11. Validate sender when available
      {
        $match: {
          $or: [
            { senderDetails: null },
            { "senderDetails.customerType": "Sender" },
          ],
        },
      },

      // 12. Group bookings under their container
      {
        $group: {
          _id: "$_id",

          container: {
            $first: "$$ROOT",
          },

          bookings: {
            $push: {
              $mergeObjects: [
                "$bookings",
                {
                  senderDetails: "$senderDetails",
                  receiverDetails: "$receiverDetails",
                  receiverCountry: "$receiverCountry",
                  stuffingDetails: "$stuffingDetails",
                },
              ],
            },
          },
        },
      },

      // 13. Return container with bookings
      {
        $project: {
          _id: "$container._id",
          containerCode: "$container.containerCode",
          company: "$container.company",
          stuffingCode: "$container.stuffingCode",
          stuffingDate: "$container.stuffingDate",
          cutOffDate: "$container.cutOffDate",
          etaCok: "$container.etaCok",
          etdCok: "$container.etdCok",
          etaUae: "$container.etaUae",
          containerStatus: "$container.containerStatus",
          bookings: 1,
        },
      },

      // 14. Newest containers first
      {
        $sort: {
          stuffingDate: -1,
        },
      },
    ]);

    console.log(
      "Stuffed Containers Outside UAE:",
      JSON.stringify(result, null, 2)
    );

    console.log("Total Containers:", result.length);

    return result;
  } catch (error) {
    console.error(
      "Error in findAllContainersStuffedOutsideUAE:",
      error
    );
    throw error;
  }
};

export interface BulkBundleMarkInput {
  bookingId: string;
  bundleMark: number[];
}

export const bulkUpdateBundleMark = async (
  updates: BulkBundleMarkInput[],
): Promise<{
  updatedBookings: BookingDocument[];
  missingBookingIds: string[];
}> => {
  const bookingIds = updates.map(
    (item) => new mongoose.Types.ObjectId(item.bookingId),
  );

  const existingBookings = await Booking.find({
    _id: { $in: bookingIds },
    isDeleted: false,
  }).select("_id");

  const existingIds = new Set(
    existingBookings.map((booking) => booking._id.toString()),
  );

  const missingBookingIds = updates
    .filter((item) => !existingIds.has(item.bookingId))
    .map((item) => item.bookingId);

  if (missingBookingIds.length > 0) {
    return {
      updatedBookings: [],
      missingBookingIds,
    };
  }

  await Booking.bulkWrite(
    updates.map((item) => ({
      updateOne: {
        filter: {
          _id: new mongoose.Types.ObjectId(item.bookingId),
          isDeleted: false,
        },
        update: {
          $set: {
            bundleMark: item.bundleMark,
          },
        },
      },
    })),
  );

  const updatedBookings = await Booking.find({
    _id: { $in: bookingIds },
    isDeleted: false,
  }).exec();

  return {
    updatedBookings,
    missingBookingIds: [],
  };
};