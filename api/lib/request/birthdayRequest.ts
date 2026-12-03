import api, { getErrorMessage } from "../apiClient";
import type { ListParams, ListResponse } from "./circularRequest";

export interface BirthdayBash {
    _id: string;
    title: string;
    department: string;
    date: string; // YYYY-MM-DD
    circularFile: string;
    createdAt: string;
    updatedAt: string;
}

const clean = <T extends object>(params: T) =>
    Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    );

const wrap = async <T>(promise: Promise<{ data: T }>, fallback: string) => {
    try {
        return (await promise).data;
    } catch (error: any) {
        throw new Error(getErrorMessage(error, fallback));
    }
};

// ---------- PUBLIC ----------

export const getTodayBirthdaysRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<BirthdayBash>>("/birthday-bash/today", { params: clean(params) }),
        "Failed to fetch birthdays."
    );

export const searchBirthdaysRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<BirthdayBash>>("/birthday-bash", { params: clean(params) }),
        "Failed to fetch birthdays."
    );

// ---------- ADMIN ----------

export const listBirthdaysAdminRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<BirthdayBash>>("/birthday-bash/admin", { params: clean(params) }),
        "Failed to fetch birthdays."
    );

export const getBirthdayRequest = (id: string) =>
    wrap(
        api.get<{ success: boolean; data: BirthdayBash }>(`/birthday-bash/${id}`),
        "Failed to fetch birthday."
    );

export const createBirthdayRequest = (formData: FormData) =>
    wrap(
        api.post<{ success: boolean; message: string; data: BirthdayBash }>("/birthday-bash", formData),
        "Failed to create Birthday Bash."
    );

export const updateBirthdayRequest = (id: string, formData: FormData) =>
    wrap(
        api.put<{ success: boolean; message: string; data: BirthdayBash }>(`/birthday-bash/${id}`, formData),
        "Failed to update Birthday Bash."
    );

export const deleteBirthdayRequest = (id: string) =>
    wrap(
        api.delete<{ success: boolean; message: string }>(`/birthday-bash/${id}`),
        "Failed to delete Birthday Bash."
    );
