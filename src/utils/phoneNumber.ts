
import { parsePhoneNumberFromString } from "libphonenumber-js";

export const normalizePhoneNumber = (
    input: string,
    defaultCountry: "IN" | "AE" | "US" = "IN",
): string => {
    const cleanedNumber = input
        .trim()
        .replace(/^whatsapp:/i, "");

    const phoneNumber = parsePhoneNumberFromString(
        cleanedNumber,
        defaultCountry,
    );

    if (!phoneNumber || !phoneNumber.isValid()) {
        throw new Error(`Invalid phone number: ${input}`);
    }

    return phoneNumber.number;
};

export const normalizePhoneNumbers = (
    numbers: string[],
): string[] => {
    const normalizedNumbers = numbers.map((number) =>
        normalizePhoneNumber(number),
    );

    return [...new Set(normalizedNumbers)];
};
