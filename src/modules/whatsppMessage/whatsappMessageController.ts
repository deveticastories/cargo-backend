
import { Response, Request } from "express";
import mongoose from "mongoose";
import twilio from "twilio";
import * as whatsappMessageService from "./whatsappMessageService";
import { RequestWithAuthData } from "../../@types/express";
import { statusCode } from "../../constants/statusCode";
import logger from "../../utils/logger";

export const sendWhatsAppMessage = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(statusCode.UNAUTHORIZED).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        const {
            groupIds,
            templateSid,
            contentVariables,
        } = req.body;

        if (!Array.isArray(groupIds) || groupIds.length === 0) {
            res.status(statusCode.BAD_REQUEST).json({
                success: false,
                message: "Please select at least one WhatsApp group",
            });
            return;
        }

        if (
            !groupIds.every(
                (id: unknown) =>
                    typeof id === "string" &&
                    mongoose.Types.ObjectId.isValid(id),
            )
        ) {
            res.status(statusCode.BAD_REQUEST).json({
                success: false,
                message: "Invalid WhatsApp group ID",
            });
            return;
        }

        if (
            typeof templateSid !== "string" ||
            !/^HX[a-fA-F0-9]{32}$/.test(templateSid.trim())
        ) {
            res.status(statusCode.BAD_REQUEST).json({
                success: false,
                message: "A valid WhatsApp template SID is required",
            });
            return;
        }

        if (
            contentVariables !== undefined &&
            (
                typeof contentVariables !== "object" ||
                contentVariables === null ||
                Array.isArray(contentVariables) ||
                !Object.values(contentVariables).every(
                    (value) => typeof value === "string",
                )
            )
        ) {
            res.status(statusCode.BAD_REQUEST).json({
                success: false,
                message: "Content variables must be an object containing string values",
            });
            return;
        }

        const campaign =
            await whatsappMessageService.sendWhatsAppMessage(
                groupIds,
                templateSid.trim(),
                req.userId,
                contentVariables as Record<string, string> | undefined,
            );

        res.status(statusCode.OK).json({
            success: true,
            message: "WhatsApp campaign processed successfully",
            data: campaign,
        });
    } catch (error: unknown) {
        logger.error("Send WhatsApp message controller error", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        res.status(statusCode.BAD_REQUEST).json({
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to send WhatsApp messages",
        });
    }
};

export const getWhatsAppMessageHistory = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(statusCode.UNAUTHORIZED).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        const campaigns =
            await whatsappMessageService.getWhatsAppMessageHistory();

        res.status(statusCode.OK).json({
            success: true,
            message: "WhatsApp message history fetched successfully",
            data: campaigns,
        });
    } catch (error: unknown) {
        logger.error("Get WhatsApp message history error", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        res.status(statusCode.INTERNAL_SERVER_ERROR).json({
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to fetch WhatsApp message history",
        });
    }
};

export const getWhatsAppMessageById = async (
    req: RequestWithAuthData,
    res: Response,
): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(statusCode.UNAUTHORIZED).json({
                success: false,
                message: "Unauthorized",
            });
            return;
        }

        const id = String(req.params.id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            res.status(statusCode.BAD_REQUEST).json({
                success: false,
                message: "Invalid WhatsApp campaign ID",
            });
            return;
        }

        const campaign =
            await whatsappMessageService.getWhatsAppMessageById(id);

        if (!campaign) {
            res.status(statusCode.NOT_FOUND).json({
                success: false,
                message: "WhatsApp campaign not found",
            });
            return;
        }

        res.status(statusCode.OK).json({
            success: true,
            message: "WhatsApp campaign fetched successfully",
            data: campaign,
        });
    } catch (error: unknown) {
        logger.error("Get WhatsApp campaign error", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        res.status(statusCode.INTERNAL_SERVER_ERROR).json({
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to fetch WhatsApp campaign",
        });
    }
};

export const whatsappStatusCallback = async (
    req: Request,
    res: Response,
): Promise<void> => {
    try {
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const signature = req.headers["x-twilio-signature"];
        const webhookUrl = process.env.TWILIO_STATUS_CALLBACK_URL;

        if (
            !authToken ||
            !signature ||
            typeof signature !== "string" ||
            !webhookUrl
        ) {
            logger.warn("Twilio callback configuration missing");
            res.sendStatus(403);
            return;
        }

        const isValid = twilio.validateRequest(
            authToken,
            signature,
            webhookUrl,
            req.body,
        );

        if (!isValid) {
            logger.warn("Invalid Twilio callback signature");
            res.sendStatus(403);
            return;
        }

        const {
            MessageSid,
            MessageStatus,
            ErrorMessage,
            ErrorCode,
        } = req.body;

        logger.info("Twilio WhatsApp callback received", {
            messageSid: MessageSid,
            messageStatus: MessageStatus,
            errorCode: ErrorCode,
            errorMessage: ErrorMessage,
        });

        if (
            typeof MessageSid !== "string" ||
            typeof MessageStatus !== "string"
        ) {
            res.sendStatus(400);
            return;
        }

        await whatsappMessageService.updateWhatsAppDeliveryStatus(
            MessageSid,
            MessageStatus,
            ErrorMessage ||
                (ErrorCode
                    ? `Twilio error code: ${ErrorCode}`
                    : undefined),
        );

        res.sendStatus(200);
    } catch (error: unknown) {
        logger.error("Twilio status callback error", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        res.sendStatus(500);
    }
};

export const getApprovedWhatsAppTemplates = async (
    req: Request,
    res: Response,
): Promise<void> => {
    try {
        const result =
            await whatsappMessageService.getApprovedWhatsAppTemplates();

        res.status(statusCode.OK).json({
            success: true,
            message: "Approved WhatsApp templates fetched successfully",
            data: result,
        });
    } catch (error: unknown) {
        logger.error("Failed to fetch WhatsApp templates", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        res.status(statusCode.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to fetch WhatsApp templates",
        });
    }
};
