import bcrypt from "bcrypt";
import { UserDocument } from "../../models/userModel";
import * as authRepository from "./authRepository";
import * as locationService from "../location/locationService";

export const loginUser = async (
    email: string,
    password: string,
    location?: {
        latitude: number;
        longitude: number;
        accuracy?: number;
    },
): Promise<UserDocument | null> => {
    const user = await authRepository.findByEmail(email);

    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) return null;

    const role = user.role as unknown as { roleName?: string };
    const roleName = role?.roleName;

    console.log("Role:", roleName);
    console.log("Location:", location);

    if (roleName === "Salesman" && location) {
        const savedLocation = await locationService.updateLocation({
            userId: user._id.toString(),
            role: roleName,
            latitude: location.latitude,
            longitude: location.longitude,
            accuracy: location.accuracy,
        });

        console.log("Saved location:", savedLocation);
    }

    return user;
};