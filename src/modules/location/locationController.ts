
import { Request, Response } from "express";
import * as locationService from "./locationService.js";
import { RequestWithAuthData } from "../../@types/express.js";

export const updateLocation = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<Response> => {
    try {
        if (!req.userId) {
            return res.status(401).json({
                success: false,
                message: "User ID not found",
            });
        }

        if (!req.role) {
            return res.status(401).json({
                success: false,
                message: "User role not found",
            });
        }

        const location = await locationService.updateLocation({
            userId: req.userId.toString(),
            role: req.role,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            accuracy: req.body.accuracy,
        });

        return res.status(201).json({
            success: true,
            message: "Location updated successfully",
            data: location,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
export const getLatestLocation = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<Response> => {
    try {
        const location = await locationService.getLatestLocation(
            req.params.userId.toString(),
        );

        if (!location) {
            return res.status(404).json({
                success: false,
                message: "Location not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: location,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getLocationHistory = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<Response> => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const result = await locationService.getLocationHistory(
            req.params.userId.toString(),
            page,
            limit,
        );

        return res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getAllLatestLocations = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<Response> => {
    try {
        const locations =
            await locationService.getAllLatestLocations();

        return res.status(200).json({
            success: true,
            total: locations.length,
            data: locations,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
