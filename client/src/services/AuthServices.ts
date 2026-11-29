import type { AxiosError } from "axios";
import { api } from "../api/axiosInstance";
import type { ApiErrorBody, AuthResponse, SignUpForm, User } from "../types/api";

//  Server vahid xəta formatından oxunaqlı mesaj çıxarır
export function getErrorMessage(
    error: unknown, 
    fallback = "Something went wrong." 
): string {

    const axiosError = error as AxiosError<ApiErrorBody>;
    const data = axiosError.response?.data?.error;

    if (data?.code === "VALIDATION_ERROR" && Array.isArray(data.details) && data.details.length) {
        const first = data.details[0];
        const field = Array.isArray(first.path) ? first.path.join(".") : "";
        return field ? `${field}: ${first.message}` : first.message;
    };

    if (data?.message) return data.message;
    if (!axiosError.response) { 
        return "Server is not responding. Please try again in a moment.";
    };
    return fallback;
};

async function userSignUp(form: SignUpForm): Promise<User> {
    const payload: Record<string, string> = {
        email: form.email.trim(),
        password: form.password,
        firstName: form.firstName,
        lastName: form.lastName.trim(),
        streetNum: form.streetNum.trim(),
        postalCode: String(form.postalCode),
        town: form.town.trim(),
        country: form.country,
    };

    if (form.company?.trim()) payload.company = form.company.trim();

    try {
        const res = await api.post("/auth/register" , payload);
        return res.data;
    } catch (error) {
        throw new Error(getErrorMessage(error, "Registration failed."));
    };
};

async function userSignIn({
    email,
    password 
    }:{
        email: string;
        password: string;
    }): Promise<AuthResponse> {
    try {
        const res = await api.post<AuthResponse>("/auth/login" , {
            email: email.trim(),
            password 
        });
        return res.data;
    } catch (error) {
        throw new Error(getErrorMessage(error, "Email or password is invalid!"));
    };
};

export { userSignUp, userSignIn };

