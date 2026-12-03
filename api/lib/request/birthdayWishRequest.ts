import api, { getErrorMessage } from "../apiClient";
import type { ListParams, ListResponse } from "./circularRequest";

export interface BirthdayWish {
    _id: string;
    name: string;
    department: string;
    date: string; // YYYY-MM-DD
    cakePhoto: string; // "" when no photo has been added yet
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

/** Everyone whose birthday is today (all of them, no pagination) */
export const getTodayWishesRequest = () =>
    wrap(
        api.get<{ success: boolean; data: BirthdayWish[]; date: string }>("/birthday-wishes/today"),
        "Failed to fetch birthday wishes."
    );

export const searchWishesRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<BirthdayWish>>("/birthday-wishes", { params: clean(params) }),
        "Failed to fetch birthday wishes."
    );

// ---------- ADMIN ----------

export const listWishesAdminRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<BirthdayWish>>("/birthday-wishes/admin", { params: clean(params) }),
        "Failed to fetch birthday wishes."
    );

export const getWishRequest = (id: string) =>
    wrap(
        api.get<{ success: boolean; data: BirthdayWish }>(`/birthday-wishes/${id}`),
        "Failed to fetch birthday wish."
    );

export const createWishRequest = (formData: FormData) =>
    wrap(
        api.post<{ success: boolean; message: string; data: BirthdayWish }>("/birthday-wishes", formData),
        "Failed to create birthday wish."
    );

export const updateWishRequest = (id: string, formData: FormData) =>
    wrap(
        api.put<{ success: boolean; message: string; data: BirthdayWish }>(`/birthday-wishes/${id}`, formData),
        "Failed to update birthday wish."
    );

export const deleteWishRequest = (id: string) =>
    wrap(
        api.delete<{ success: boolean; message: string }>(`/birthday-wishes/${id}`),
        "Failed to delete birthday wish."
    );
