
import * as locationRepository from "./locationRepository.js";

interface LocationInput {
    userId: string;
    role: string;
    latitude: number;
    longitude: number;
    accuracy?: number;
}

export const updateLocation = async (data: LocationInput) => {
    if (data.role !== "Salesman") {
        throw new Error("Only Salesman can update location");
    }

    if (
        !Number.isFinite(data.latitude) ||
        !Number.isFinite(data.longitude) ||
        data.latitude < -90 ||
        data.latitude > 90 ||
        data.longitude < -180 ||
        data.longitude > 180
    ) {
        throw new Error("Invalid location coordinates");
    }

    if (
        data.accuracy !== undefined &&
        (!Number.isFinite(data.accuracy) || data.accuracy < 0)
    ) {
        throw new Error("Invalid location accuracy");
    }

    return locationRepository.createLocation({
        userId: data.userId,
        latitude: data.latitude,
        longitude: data.longitude,
        accuracy: data.accuracy,
    });
};

export const getLatestLocation = async (userId: string) => {
    const location = await locationRepository.findLatestLocation(userId);

    if (!location || location.locations.length === 0) {
        return null;
    }

    const latestLocation = location.locations[
        location.locations.length - 1
    ];

    return {
        userId: location.userId,
        location: latestLocation,
    };
};

export const getLocationHistory = async (
    userId: string,
    page = 1,
    limit = 20,
) => {
    if (!Number.isInteger(page) || page < 1) {
        throw new Error("Invalid page number");
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        throw new Error("Limit must be between 1 and 100");
    }

    return locationRepository.findLocationHistory(
        userId,
        page,
        limit,
    );
};

export const getAllLatestLocations = async () => {
    const locations = await locationRepository.findAllLatestLocations();

    return locations;
};
