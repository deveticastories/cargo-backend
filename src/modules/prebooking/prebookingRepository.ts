import PreBooking, {
    PreBookingDocument,
} from "../../models/prebookingModel";

export const create = async (
    preBookingData: Partial<PreBookingDocument>,
): Promise<PreBookingDocument> => {
    const preBooking = new PreBooking(preBookingData);

    return await preBooking.save();
};
/**
 * Highest number used in any "PBK-<n>" ID, or 0 if none. Ordered by the number itself, not
 * `createdAt` — IDs weren't always issued in creation order, so the newest record can hold a
 * lower number than an older one, and "newest + 1" would reissue a taken ID (E11000).
 * Includes soft-deleted records: they still hold their preBookingId in the unique index.
 */
export const getHighestPreBookingNumber = async (): Promise<number> => {
    const [top] = await PreBooking.aggregate<{ n: number }>([
        { $match: { preBookingId: /^PBK-\d+$/ } },
        {
            $project: {
                n: {
                    $toInt: {
                        $substrCP: [
                            "$preBookingId",
                            4,
                            { $subtract: [{ $strLenCP: "$preBookingId" }, 4] },
                        ],
                    },
                },
            },
        },
        { $sort: { n: -1 } },
        { $limit: 1 },
    ]);
    return top?.n ?? 0;
};
export const findById = async (
    id: string,
): Promise<PreBookingDocument | null> => {
    return PreBooking.findOne({
        _id: id,
        isDeleted: false,
    })
        .populate("sender")
        .exec();
};

export const updateById = async (
    id: string,
    updateData: Partial<PreBookingDocument>,
): Promise<PreBookingDocument | null> => {
    return PreBooking.findOneAndUpdate(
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
        .exec();
};

export const getAllPreBookings = async (): Promise<
    PreBookingDocument[]
> => {
    return PreBooking.find({
        isDeleted: false,
    })
        .populate("sender")
        .sort({ createdAt: -1 })
        .exec();
};

export const deletePreBooking = async (
    id: string,
): Promise<PreBookingDocument | null> => {
    return PreBooking.findOneAndUpdate(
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
        .exec();
}; export const changePreBookingStatus = async (
  id: string,
  preBookingStatus: "Pending" | "Collected" | "Canceled",
  updatedBy?: string,
): Promise<PreBookingDocument | null> => {
  return PreBooking.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: {
        preBookingStatus,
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
    .exec();
};