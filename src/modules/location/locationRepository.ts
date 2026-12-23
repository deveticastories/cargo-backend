import UserLocation from "../../models/userLocationModel.js";

interface LocationInput {
    userId: string;
    latitude: number;
    longitude: number;
    accuracy?: number;
}

export const createLocation = async (data: LocationInput) => {
    return UserLocation.findOneAndUpdate(
        {
            userId: data.userId,
            isDeleted: false,
        },
        {
            $push: {
                locations: {
                    latitude: data.latitude,
                    longitude: data.longitude,
                    accuracy: data.accuracy,
                    capturedAt: new Date(),
                },
            },
        },
        {
            returnDocument: "after",
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true,
        },
    ).exec();
};

export const findLatestLocation = async (userId: string) => {
    return UserLocation.findOne({
        userId,
        isDeleted: false,
    })
        .populate("userId", "name empId contact email")
        .exec();
};

export const findLocationHistory = async (
    userId: string,
    page: number,
    limit: number,
) => {
    const skip = (page - 1) * limit;

    const result = await UserLocation.aggregate([
        {
            $match: {
                userId: new (await import("mongoose")).default.Types.ObjectId(userId),
                isDeleted: false,
            },
        },
        {
            $project: {
                userId: 1,
                locations: {
                    $slice: [
                        {
                            $reverseArray: "$locations",
                        },
                        skip,
                        limit,
                    ],
                },
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "userId",
                foreignField: "_id",
                as: "user",
            },
        },
        {
            $unwind: "$user",
        },
        {
            $project: {
                locations: 1,
                "user.name": 1,
                "user.empId": 1,
                "user.contact": 1,
            },
        },
    ]);

    const document = await UserLocation.findOne({
        userId,
        isDeleted: false,
    }).select("locations");

    const total = document?.locations.length ?? 0;

    return {
        locations: result[0]?.locations ?? [],
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
}; export const findAllLatestLocations = async () => {
    return UserLocation.aggregate([
        {
            $match: {
                isDeleted: false,
                "locations.0": { $exists: true },
            },
        },
        {
            $project: {
                userId: 1,
                latestLocation: {
                    $arrayElemAt: ["$locations", -1],
                },
            },
        },
        {
            $lookup: {
                from: "users",
                localField: "userId",
                foreignField: "_id",
                as: "user",
            },
        },
        {
            $unwind: "$user",
        },
        {
            $match: {
                "user.isDeleted": false,
                "user.status": true,
            },
        },
        {
            $lookup: {
                from: "roles",
                localField: "user.role",
                foreignField: "_id",
                as: "role",
            },
        },
        {
            $match: {
                "role.roleName": "Salesman",
            },
        },
        {
            $project: {
                _id: 1,
                userId: 1,
                latestLocation: 1,
                "user.name": 1,
                "user.empId": 1,
                "user.contact": 1,
            },
        },
    ]);
};