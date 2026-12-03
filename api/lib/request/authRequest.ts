import api, { getErrorMessage } from "../apiClient";

export interface AuthUser {
    _id: string;
    username: string;
    email: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    token: string;
    user: AuthUser;
}

export async function loginRequest(
    email: string,
    password: string
): Promise<LoginResponse> {
    try {
        const response = await api.post<LoginResponse>("/auth/login", {
            email,
            password,
        });
        return response.data;
    } catch (error: any) {
        throw new Error(
            getErrorMessage(error, "Login failed. Please try again.")
        );
    }
}

export async function getProfileRequest(): Promise<{
    success: boolean;
    user: AuthUser;
}> {
    try {
        const response = await api.get("/auth/profile");
        return response.data;
    } catch (error: any) {
        throw new Error(getErrorMessage(error, "Failed to load profile."));
    }
}
