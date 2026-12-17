import { Response } from "express";
import { RequestWithAuthData } from "../../@types/express";
import * as pettyCashService from "./pettyCashService";

export const getPettyCashDetails = async (
    req: RequestWithAuthData,
    res: Response,
) => {
    if (!req.userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    try {
        const pettyCash =
            await pettyCashService.getPettyCashDetails();

        return res.status(200).json({
            success: true,
            message: "Petty cash details fetched successfully.",
            data: pettyCash,
        });
    } catch (error: any) {
        const statusCode =
            error?.message === "PETTY_CASH_NOT_FOUND"
                ? 404
                : 500;

        return res.status(statusCode).json({
            success: false,
            message:
                error?.message || "Failed to fetch petty cash details.",
        });
    }
};
export const getPickupPayments = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        const result = await pettyCashService.getPickupPayments();

        res.status(200).json({
            success: true,
            message: "Pickup payments fetched successfully.",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message:
                error?.message || "Failed to fetch pickup payments.",
        });
    }
};
export const getSalesmanPayments = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        const result = await pettyCashService.getSalesmanPayments();

        res.status(200).json({
            success: true,
            message: "Salesman payments fetched successfully.",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message:
                error?.message || "Failed to fetch salesman payments.",
        });
    }
};