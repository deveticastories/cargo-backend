
import mongoose from "mongoose";
import twilioClient from "../../config/twilio";
import * as whatsappMessageRepository from "./whatsappMessageRepository";
import { WhatsAppMessageDocument } from "../../models/whatsappMessageModel";
import logger from "../../utils/logger";

type DeliveryStatus =
    | "Pending"
    | "Queued"
    | "Sending"
    | "Sent"
    | "Delivered"
    | "Read"
    | "Failed"
    | "Undelivered";

const normalizeWhatsAppNumber = (phoneNumber: string): string => {
    let number = phoneNumber.trim();

    number = number.replace(/^whatsapp:/i, "");
    number = number.replace(/[\s()-]/g, "");

    if (/^\d{10}$/.test(number)) {
        number = `+91${number}`;
    }

    if (!/^\+[1-9]\d{7,14}$/.test(number)) {
        throw new Error(`Invalid WhatsApp phone number: ${phoneNumber}`);
    }

    return number;
};

const getWhatsAppNumber = (phoneNumber: string): string => {
    return `whatsapp:${normalizeWhatsAppNumber(phoneNumber)}`;
};

const getTwilioDeliveryStatus = (
    status: string,
): DeliveryStatus | null => {
    const statusMap: Record<string, DeliveryStatus> = {
        accepted: "Queued",
        scheduled: "Queued",
        queued: "Queued",
        sending: "Sending",
        sent: "Sent",
        delivered: "Delivered",
        read: "Read",
        failed: "Failed",
        undelivered: "Undelivered",
    };

    return statusMap[status.toLowerCase()] || null;
};

export const sendWhatsAppMessage = async (
    groupIds: string[],
    templateSid: string,
    createdBy?: mongoose.Types.ObjectId,
    contentVariables?: Record<string, string>,
): Promise<WhatsAppMessageDocument> => {
    try {
        if (!Array.isArray(groupIds) || groupIds.length === 0) {
            throw new Error("Please select at least one WhatsApp group");
        }

        if (!templateSid || !templateSid.trim()) {
            throw new Error("Please select an approved WhatsApp template");
        }

        if (!/^HX[a-fA-F0-9]{32}$/.test(templateSid.trim())) {
            throw new Error("Invalid WhatsApp template SID");
        }

        if (
            !process.env.TWILIO_WHATSAPP_FROM ||
            !process.env.TWILIO_STATUS_CALLBACK_URL
        ) {
            throw new Error("Twilio WhatsApp configuration is missing");
        }

        const invalidIds = groupIds.filter(
            (id) => !mongoose.Types.ObjectId.isValid(id),
        );

        if (invalidIds.length) {
            throw new Error("Invalid WhatsApp group ID");
        }

        const uniqueGroupIds = [...new Set(groupIds)];

        const groups = await whatsappMessageRepository.getGroupsByIds(
            uniqueGroupIds,
        );

        if (groups.length !== uniqueGroupIds.length) {
            throw new Error("One or more WhatsApp groups were not found");
        }

        const allPhoneNumbers = groups.flatMap(
            (group) => group.mobilenumbers || [],
        );

        const phoneNumberSet = new Set<string>();

        for (const phoneNumber of allPhoneNumbers) {
            if (phoneNumber?.trim()) {
                phoneNumberSet.add(
                    normalizeWhatsAppNumber(phoneNumber),
                );
            }
        }

        const phoneNumbers = [...phoneNumberSet];

        if (!phoneNumbers.length) {
            throw new Error("No valid WhatsApp phone numbers found");
        }

        const recipients = phoneNumbers.map((phoneNumber) => ({
            phoneNumber,
            deliveryStatus: "Pending" as const,
        }));

        const campaign = await whatsappMessageRepository.create({
            groupIds: uniqueGroupIds.map(
                (id) => new mongoose.Types.ObjectId(id),
            ),
            templateSid: templateSid.trim(),
            totalRecipients: recipients.length,
            sentCount: 0,
            failedCount: 0,
            campaignStatus: "Processing",
            recipients,
            createdBy,
        });

        for (const recipient of recipients) {
            try {
                await whatsappMessageRepository.updateRecipientByPhone(
                    String(campaign._id),
                    recipient.phoneNumber,
                    {
                        deliveryStatus: "Sending",
                    },
                );

                const response = await twilioClient.messages.create({
                    from: process.env.TWILIO_WHATSAPP_FROM!,
                    to: getWhatsAppNumber(recipient.phoneNumber),
                    contentSid: templateSid.trim(),
                    ...(contentVariables &&
                        Object.keys(contentVariables).length > 0
                        ? {
                            contentVariables: JSON.stringify(
                                contentVariables,
                            ),
                        }
                        : {}),
                    statusCallback: process.env.TWILIO_STATUS_CALLBACK_URL,
                });

                await whatsappMessageRepository.updateRecipientByPhone(
                    String(campaign._id),
                    recipient.phoneNumber,
                    {
                        deliveryStatus: "Queued",
                        messageSid: response.sid,
                    },
                );

                logger.info("WhatsApp template accepted by Twilio", {
                    campaignId: String(campaign._id),
                    templateSid,
                    messageSid: response.sid,
                    status: response.status,
                });

                try {
                    const latestMessage =
                        await twilioClient.messages(response.sid).fetch();

                    await updateWhatsAppDeliveryStatus(
                        response.sid,
                        latestMessage.status,
                        latestMessage.errorMessage || undefined,
                    );

                    logger.info("Latest Twilio message status fetched", {
                        messageSid: response.sid,
                        status: latestMessage.status,
                        errorCode: latestMessage.errorCode,
                        errorMessage: latestMessage.errorMessage,
                    });
                } catch (fetchError: unknown) {
                    logger.warn("Unable to fetch Twilio message status", {
                        messageSid: response.sid,
                        error:
                            fetchError instanceof Error
                                ? fetchError.message
                                : "Unknown error",
                    });
                }
            } catch (error: unknown) {
                const errorMessage =
                    error instanceof Error
                        ? error.message
                        : "Failed to send WhatsApp template";

                await whatsappMessageRepository.updateRecipientByPhone(
                    String(campaign._id),
                    recipient.phoneNumber,
                    {
                        deliveryStatus: "Failed",
                        errorMessage,
                    },
                );

                logger.error("WhatsApp template sending failed", {
                    campaignId: String(campaign._id),
                    templateSid,
                    phoneNumber: recipient.phoneNumber,
                    error: errorMessage,
                });
            }
        }

        const updatedCampaign =
            await whatsappMessageRepository.updateCampaignCounts(
                String(campaign._id),
            );

        if (!updatedCampaign) {
            throw new Error("Unable to update WhatsApp campaign");
        }

        return updatedCampaign;
    } catch (error: unknown) {
        logger.error("Error sending WhatsApp bulk template", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw new Error(
            error instanceof Error
                ? error.message
                : "Failed to send WhatsApp messages",
        );
    }
};

export const getWhatsAppMessageHistory = async (): Promise<
    WhatsAppMessageDocument[]
> => {
    return whatsappMessageRepository.getAll();
};

export const getWhatsAppMessageById = async (
    id: string,
): Promise<WhatsAppMessageDocument | null> => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error("Invalid WhatsApp campaign ID");
    }

    return whatsappMessageRepository.findById(id);
};

export const updateWhatsAppDeliveryStatus = async (
    messageSid: string,
    twilioStatus: string,
    errorMessage?: string,
): Promise<void> => {
    try {
        if (!messageSid || !twilioStatus) {
            throw new Error(
                "Twilio Message SID and status are required",
            );
        }

        const deliveryStatus =
            getTwilioDeliveryStatus(twilioStatus);

        if (!deliveryStatus) {
            logger.warn("Unknown Twilio delivery status received", {
                messageSid,
                twilioStatus,
            });
            return;
        }

        const campaign =
            await whatsappMessageRepository.updateRecipientBySid(
                messageSid,
                deliveryStatus,
                errorMessage,
            );

        if (!campaign) {
            logger.warn(
                "WhatsApp campaign not found for Twilio Message SID",
                {
                    messageSid,
                    twilioStatus,
                },
            );
            return;
        }

        const updatedCampaign =
            await whatsappMessageRepository.updateCampaignCounts(
                String(campaign._id),
            );

        if (!updatedCampaign) {
            logger.error(
                "Unable to update WhatsApp campaign statistics",
                {
                    campaignId: String(campaign._id),
                    messageSid,
                },
            );
            return;
        }

        logger.info("WhatsApp delivery status updated", {
            campaignId: String(campaign._id),
            messageSid,
            deliveryStatus,
            sentCount: updatedCampaign.sentCount,
            failedCount: updatedCampaign.failedCount,
            campaignStatus: updatedCampaign.campaignStatus,
        });
    } catch (error: unknown) {
        logger.error("WhatsApp delivery callback processing failed", {
            messageSid,
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw error;
    }
};

interface TwilioTemplateContent {
    body?: string;
    title?: string;
    subtitle?: string;
    media?: string[];
    [key: string]: unknown;
}

interface TwilioTemplateDetails {
    sid: string;
    friendly_name: string;
    language: string;
    types: Record<string, TwilioTemplateContent>;
    variables?: Record<string, string>;
}

export const getApprovedWhatsAppTemplates = async () => {
    try {
        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;

        if (!accountSid || !authToken) {
            throw new Error("Twilio credentials are missing");
        }

        const authorization = `Basic ${Buffer.from(
            `${accountSid}:${authToken}`,
        ).toString("base64")}`;

        const response = await fetch(
            "https://content.twilio.com/v2/ContentAndApprovals?ChannelEligibility=whatsapp:approved&PageSize=100",
            {
                method: "GET",
                headers: {
                    Authorization: authorization,
                },
            },
        );

        if (!response.ok) {
            throw new Error(
                `Twilio template fetch failed: ${await response.text()}`,
            );
        }

        const result = await response.json() as {
            contents?: Array<{
                sid: string;
            }>;
        };

        const templates = await Promise.all(
            (result.contents || []).map(async (template) => {
                const detailResponse = await fetch(
                    `https://content.twilio.com/v1/Content/${template.sid}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: authorization,
                        },
                    },
                );

                if (!detailResponse.ok) {
                    logger.error(
                        "Failed to fetch Twilio template details",
                        {
                            templateSid: template.sid,
                            error: await detailResponse.text(),
                        },
                    );

                    return null;
                }

                const details =
                    await detailResponse.json() as TwilioTemplateDetails;

                const contentTypes = Object.keys(details.types || {});

                const messageBody =
                    typeof details.types?.["twilio/text"]?.body === "string"
                        ? details.types["twilio/text"].body
                        : null;

                return {
                    templateSid: details.sid,
                    templateName: details.friendly_name,
                    language: details.language,
                    contentTypes,
                    approvalStatus: "Approved",
                    messageBody,
                    messageContent: details.types,
                    variables: details.variables || {},
                };
            }),
        );

        return templates.filter((template) => template !== null);
    } catch (error: unknown) {
        logger.error("Failed to fetch WhatsApp templates", {
            error:
                error instanceof Error
                    ? error.message
                    : "Unknown error",
        });

        throw error;
    }
};
