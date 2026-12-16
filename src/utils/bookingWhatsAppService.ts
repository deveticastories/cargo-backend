import twilioClient from "../config/twilio";
import { BookingDocument } from "../models/bookingModel";
import logger from "./logger";
import CustomerModel from "../models/customerModel";
const normalizeWhatsAppNumber = (phoneNumber: string): string => {
    let number = phoneNumber
        .replace(/^whatsapp:/i, "")
        .replace(/[\s()-]/g, "");

    if (/^\d{10}$/.test(number)) {
        number = `+91${number}`;
    } else if (/^\d{11,14}$/.test(number)) {
        number = `+${number}`;
    }

    if (!/^\+[1-9]\d{7,14}$/.test(number)) {
        throw new Error(`Invalid WhatsApp number: ${phoneNumber}`);
    }

    return `whatsapp:${number}`;
};

export const sendBookingWhatsAppNotification = async (
    booking: BookingDocument,
): Promise<void> => {
    try {
        const templateSid =
            process.env.TWILIO_BOOKING_CONFIRMATION_TEMPLATE_SID;

        const from = process.env.TWILIO_WHATSAPP_FROM;

        if (!templateSid || !from) {
            throw new Error(
                "WhatsApp booking template SID or sender number is missing",
            );
        }

        const [sender, receiver] = await Promise.all([
            CustomerModel.findOne({
                _id: booking.sender,
                isDeleted: false,
            }),
            CustomerModel.findOne({
                _id: booking.receiver,
                isDeleted: false,
            }),
        ]);

        const customers = [
            { customer: sender, label: "Sender" },
            { customer: receiver, label: "Receiver" },
        ];

        const recipients = new Map<string, string>();

        for (const item of customers) {
            if (!item.customer?.whatsapp) {
                logger.warn(
                    `${item.label} WhatsApp number missing for booking ${booking.bookingId}`,
                );
                continue;
            }

            try {
                const phoneNumber = normalizeWhatsAppNumber(
                    item.customer.whatsapp,
                );

                if (!recipients.has(phoneNumber)) {
                    recipients.set(phoneNumber, item.customer.name || "Customer");
                }
            } catch (error: any) {
                logger.warn(
                    `Invalid ${item.label} WhatsApp number for booking ${booking.bookingId}: ${error.message}`,
                );
            }
        }

        const bookingDate = new Date(booking.date).toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                timeZone: "Asia/Kolkata",
            },
        );

        const contentVariables = {
            "1": "",
            "2": booking.bookingId,
            "3": bookingDate,
            "4": booking.bundleType,
            "5": String(booking.bundleCount),
            "6": booking.pickupVia,
            "7": booking.packingStatus,
        };

        for (const [to, customerName] of recipients) {
            try {
                await twilioClient.messages.create({
                    from,
                    to,
                    contentSid: templateSid,
                    contentVariables: JSON.stringify({
                        ...contentVariables,
                        "1": customerName,
                    }),
                });

                logger.info(
                    `Booking WhatsApp notification sent to ${to} for booking ${booking.bookingId}`,
                );
            } catch (error: any) {
                logger.error(
                    `Failed to send booking WhatsApp notification to ${to}: ${error.message}`,
                );
            }
        }
    } catch (error: any) {
        logger.error(
            `Booking WhatsApp notification error for ${booking.bookingId}: ${error.message}`,
        );
    }
};
export const sendPackageListAddedWhatsAppNotification = async (
    booking: BookingDocument,
): Promise<void> => {
    try {
        const templateSid = process.env.TWILIO_PACKAGE_LIST_TEMPLATE_SID;
        const from = process.env.TWILIO_WHATSAPP_FROM;

        if (!templateSid || !from) {
            logger.error(
                "Package list WhatsApp template SID or sender is missing",
            );
            return;
        }

        const [sender, receiver] = await Promise.all([
            CustomerModel.findOne({
                _id: booking.sender,
                isDeleted: false,
            }),
            CustomerModel.findOne({
                _id: booking.receiver,
                isDeleted: false,
            }),
        ]);

        const recipients = new Map<string, string>();

        for (const customer of [sender, receiver]) {
            if (!customer?.whatsapp) continue;

            try {
                const phone = normalizeWhatsAppNumber(customer.whatsapp);

                if (!recipients.has(phone)) {
                    recipients.set(phone, customer.name || "Customer");
                }
            } catch (error: any) {
                logger.warn(
                    `Invalid WhatsApp number for booking ${booking.bookingId}: ${error?.message}`,
                );
            }
        }

        for (const [to, customerName] of recipients) {
            try {
                const response = await twilioClient.messages.create({
                    from,
                    to,
                    contentSid: templateSid,
                    contentVariables: JSON.stringify({
                        "1": customerName,
                        "2": booking.bookingId,
                        "3": "Added",
                    }),
                });


            } catch (error: any) {
                logger.error(
                    `Package list WhatsApp notification failed | Booking: ${booking.bookingId} | To: ${to} | Code: ${error?.code} | Message: ${error?.message}`,
                );
            }
        }
    } catch (error: any) {
        logger.error(
            `Package list WhatsApp notification failed for booking ${booking.bookingId}: ${error?.message}`,
        );
    }
};
export const sendStuffedWhatsAppNotification = async (
    booking: BookingDocument,
): Promise<void> => {
    try {
       

        const templateSid = process.env.TWILIO_STUFFED_TEMPLATE_SID;
        const from = process.env.TWILIO_WHATSAPP_FROM;

    
        if (!templateSid || !from) {
            console.log("ERROR: Stuffing WhatsApp template SID or sender is missing");
            logger.error("Stuffing WhatsApp template SID or sender is missing");
            return;
        }

        const [sender, receiver] = await Promise.all([
            CustomerModel.findOne({
                _id: booking.sender,
                isDeleted: false,
            }),
            CustomerModel.findOne({
                _id: booking.receiver,
                isDeleted: false,
            }),
        ]);


        const recipients = new Map<string, string>();

        for (const customer of [sender, receiver]) {
            if (!customer?.whatsapp) {
                console.log("Skipping customer: WhatsApp number missing");
                continue;
            }

            try {
                const phone = normalizeWhatsAppNumber(customer.whatsapp);



                if (!recipients.has(phone)) {
                    recipients.set(phone, customer.name || "Customer");
                } else {
                    console.log("Duplicate WhatsApp number skipped:", phone);
                }
            } catch (error: any) {


                logger.warn(
                    `Invalid WhatsApp number for booking ${booking.bookingId}: ${error?.message}`,
                );
            }
        }


        for (const [to, customerName] of recipients) {
            try {
                const contentVariables = {
                    "1": customerName,
                    "2": booking.bookingId,
                    "3": "Stuffed",
                };

                ;

                const response = await twilioClient.messages.create({
                    from,
                    to,
                    contentSid: templateSid,
                    contentVariables: JSON.stringify(contentVariables),
                });



                logger.info(
                    `Stuffed WhatsApp notification sent for booking ${booking.bookingId} to ${to}`,
                );
            } catch (error: any) {


                logger.error(
                    `Stuffed WhatsApp notification failed for ${booking.bookingId} to ${to}: ${error?.message}`,
                );
            }
        }


    } catch (error: any) {


        logger.error(
            `Stuffed WhatsApp notification failed for booking ${booking.bookingId}: ${error?.message}`,
        );
    }
};