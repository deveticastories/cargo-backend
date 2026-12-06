
import WhatsAppMessage, {
    WhatsAppMessageDocument,
} from "../../models/whatsappMessageModel";

import WhatsAppGroups from "../../models/whatsappGroupModel";

type DeliveryStatus =
    | "Pending"
    | "Queued"
    | "Sending"
    | "Sent"
    | "Delivered"
    | "Read"
    | "Failed"
    | "Undelivered";

type CampaignStatus =
    | "Processing"
    | "Completed"
    | "Partially Failed"
    | "Failed";

interface RecipientUpdate {
    deliveryStatus: DeliveryStatus;
    messageSid?: string;
    errorMessage?: string;
}

const terminalStatuses: DeliveryStatus[] = [
    "Delivered",
    "Read",
    "Failed",
    "Undelivered",
];

const statusPriority: Record<DeliveryStatus, number> = {
    Pending: 0,
    Queued: 1,
    Sending: 2,
    Sent: 3,
    Delivered: 4,
    Read: 5,
    Failed: 0,
    Undelivered: 0,
};

export const create = async (
    data: Partial<WhatsAppMessageDocument>,
): Promise<WhatsAppMessageDocument> => {
    const campaign = new WhatsAppMessage(data);
    return campaign.save();
};

export const findById = async (
    id: string,
): Promise<WhatsAppMessageDocument | null> => {
    return WhatsAppMessage.findOne({
        _id: id,
        isDeleted: false,
    }).exec();
};

export const getAll = async (): Promise<WhatsAppMessageDocument[]> => {
    return WhatsAppMessage.find({
        isDeleted: false,
    })
        .sort({ createdAt: -1 })
        .exec();
};

export const getGroupsByIds = async (groupIds: string[]) => {
    return WhatsAppGroups.find({
        _id: { $in: groupIds },
        isDeleted: false,
    }).exec();
};

export const updateRecipientByPhone = async (
    campaignId: string,
    phoneNumber: string,
    data: RecipientUpdate,
) => {
    const updateData: Record<string, unknown> = {
        "recipients.$.deliveryStatus": data.deliveryStatus,
    };

    if (data.messageSid) {
        updateData["recipients.$.messageSid"] = data.messageSid;
    }

    if (data.errorMessage) {
        updateData["recipients.$.errorMessage"] = data.errorMessage;
    }

    return WhatsAppMessage.findOneAndUpdate(
        {
            _id: campaignId,
            isDeleted: false,
            recipients: {
                $elemMatch: {
                    phoneNumber,
                    deliveryStatus: {
                        $nin: terminalStatuses,
                    },
                },
            },
        },
        {
            $set: updateData,
        },
        {
            returnDocument: "after",
        },
    ).exec();
};

export const updateRecipientBySid = async (
    messageSid: string,
    deliveryStatus: DeliveryStatus,
    errorMessage?: string,
): Promise<WhatsAppMessageDocument | null> => {
    const campaign = await WhatsAppMessage.findOne({
        isDeleted: false,
        "recipients.messageSid": messageSid,
    }).exec();

    if (!campaign) {
        return null;
    }

    const recipient = campaign.recipients.find(
        (item) => item.messageSid === messageSid,
    );

    if (!recipient) {
        return null;
    }

    const currentStatus = recipient.deliveryStatus as DeliveryStatus;

    if (terminalStatuses.includes(currentStatus)) {
        return campaign;
    }

    if (
        deliveryStatus !== "Failed" &&
        deliveryStatus !== "Undelivered" &&
        statusPriority[deliveryStatus] < statusPriority[currentStatus]
    ) {
        return campaign;
    }

    const updateData: Record<string, unknown> = {
        "recipients.$.deliveryStatus": deliveryStatus,
    };

    if (errorMessage) {
        updateData["recipients.$.errorMessage"] = errorMessage;
    }

    const updated = await WhatsAppMessage.findOneAndUpdate(
        {
            _id: campaign._id,
            isDeleted: false,
            recipients: {
                $elemMatch: {
                    messageSid,
                    deliveryStatus: currentStatus,
                },
            },
        },
        {
            $set: updateData,
        },
        {
            returnDocument: "after",
        },
    ).exec();

    return updated || WhatsAppMessage.findOne({
        _id: campaign._id,
        isDeleted: false,
    }).exec();
};

export const updateCampaignCounts = async (
    campaignId: string,
): Promise<WhatsAppMessageDocument | null> => {
    const campaign = await WhatsAppMessage.findOne({
        _id: campaignId,
        isDeleted: false,
    }).exec();

    if (!campaign) {
        return null;
    }

    const recipients = campaign.recipients;

    const sentCount = recipients.filter((recipient) =>
        ["Sent", "Delivered", "Read"].includes(
            recipient.deliveryStatus,
        ),
    ).length;

    const failedCount = recipients.filter((recipient) =>
        ["Failed", "Undelivered"].includes(
            recipient.deliveryStatus,
        ),
    ).length;

    const completedCount = recipients.filter((recipient) =>
        terminalStatuses.includes(
            recipient.deliveryStatus as DeliveryStatus,
        ),
    ).length;

    let campaignStatus: CampaignStatus = "Processing";

    if (completedCount === campaign.totalRecipients) {
        campaignStatus =
            failedCount === campaign.totalRecipients
                ? "Failed"
                : failedCount > 0
                    ? "Partially Failed"
                    : "Completed";
    }

    return WhatsAppMessage.findOneAndUpdate(
        {
            _id: campaignId,
            isDeleted: false,
        },
        {
            $set: {
                sentCount,
                failedCount,
                campaignStatus,
            },
        },
        {
            returnDocument: "after",
        },
    ).exec();
};
