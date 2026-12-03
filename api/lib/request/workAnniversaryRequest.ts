import api, { getErrorMessage } from "../apiClient";
import type { ListParams, ListResponse } from "./circularRequest";

export interface WorkAnniversary {
    _id: string;
    name: string;
    department: string;
    date: string; // YYYY-MM-DD
    years?: number; // years completed (optional)
    photo: string; // "" when no photo has been added yet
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

/** Everyone whose work anniversary is today (all of them, no pagination) */
export const getTodayAnniversariesRequest = () =>
    wrap(
        api.get<{ success: boolean; data: WorkAnniversary[]; date: string }>("/work-anniversaries/today"),
        "Failed to fetch work anniversaries."
    );

export const searchAnniversariesRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<WorkAnniversary>>("/work-anniversaries", { params: clean(params) }),
        "Failed to fetch work anniversaries."
    );

// ---------- ADMIN ----------

export const listAnniversariesAdminRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<WorkAnniversary>>("/work-anniversaries/admin", { params: clean(params) }),
        "Failed to fetch work anniversaries."
    );

export const getAnniversaryRequest = (id: string) =>
    wrap(
        api.get<{ success: boolean; data: WorkAnniversary }>(`/work-anniversaries/${id}`),
        "Failed to fetch work anniversary."
    );

export const createAnniversaryRequest = (formData: FormData) =>
    wrap(
        api.post<{ success: boolean; message: string; data: WorkAnniversary }>("/work-anniversaries", formData),
        "Failed to create work anniversary."
    );

export const updateAnniversaryRequest = (id: string, formData: FormData) =>
    wrap(
        api.put<{ success: boolean; message: string; data: WorkAnniversary }>(`/work-anniversaries/${id}`, formData),
        "Failed to update work anniversary."
    );

export const deleteAnniversaryRequest = (id: string) =>
    wrap(
        api.delete<{ success: boolean; message: string }>(`/work-anniversaries/${id}`),
        "Failed to delete work anniversary."
    );
