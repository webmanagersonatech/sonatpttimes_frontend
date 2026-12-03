import api, { getErrorMessage } from "../apiClient";

export interface Attachment {
    _id: string;
    filename: string;
    createdAt: string;
}

export interface Circular {
    _id: string;
    circularId: string;
    title: string;
    department: string;
    date: string; // YYYY-MM-DD
    endDate: string; // YYYY-MM-DD
    circularFile: string;
    attachments: Attachment[];
    createdAt: string;
    updatedAt: string;
}

export interface Pagination {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
}

export interface ListResponse<T> {
    success: boolean;
    message: string;
    data: T[];
    pagination: Pagination;
}

export interface ListParams {
    page?: number;
    limit?: number;
    search?: string;
    startDate?: string;
    endDate?: string;
}

export interface ArchiveParams {
    year: string;
    month: string;
    day?: string;
    search?: string;
    page?: number;
    limit?: number;
}

export interface ArchiveYear {
    year: string;
    months: { id: string; name: string }[];
}

// Drop empty values so they are not sent as "?search="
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

export const getLatestCircularsRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<Circular>>("/circular/latest", { params: clean(params) }),
        "Failed to fetch circulars."
    );

export const searchCircularsRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<Circular>>("/circular", { params: clean(params) }),
        "Failed to fetch circulars."
    );

export const getArchiveYearsRequest = () =>
    wrap(api.get<ArchiveYear[]>("/circular/archive/years"), "Failed to fetch archives.");

export const getArchiveCircularsRequest = (params: ArchiveParams) =>
    wrap(
        api.get<ListResponse<Circular>>("/circular/archive", { params: clean(params) }),
        "Failed to fetch circulars."
    );

// ---------- ADMIN ----------

export const listCircularsAdminRequest = (params: ListParams = {}) =>
    wrap(
        api.get<ListResponse<Circular>>("/circular/admin", { params: clean(params) }),
        "Failed to fetch circulars."
    );

export const getCircularRequest = (id: string) =>
    wrap(
        api.get<{ success: boolean; data: Circular }>(`/circular/${id}`),
        "Failed to fetch circular."
    );

export const createCircularRequest = (formData: FormData) =>
    wrap(
        api.post<{ success: boolean; message: string; data: Circular }>("/circular", formData),
        "Failed to create circular."
    );

export const updateCircularRequest = (id: string, formData: FormData) =>
    wrap(
        api.put<{ success: boolean; message: string; data: Circular }>(`/circular/${id}`, formData),
        "Failed to update circular."
    );

export const deleteCircularRequest = (id: string) =>
    wrap(
        api.delete<{ success: boolean; message: string }>(`/circular/${id}`),
        "Failed to delete circular."
    );

export const addAttachmentsRequest = (id: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => formData.append("attachments", file));
    return wrap(
        api.post<{ success: boolean; message: string; data: Circular }>(
            `/circular/${id}/attachments`,
            formData
        ),
        "Failed to add attachments."
    );
};

export const deleteAttachmentRequest = (id: string, attachmentId: string) =>
    wrap(
        api.delete<{ success: boolean; message: string; data: Circular }>(
            `/circular/${id}/attachments/${attachmentId}`
        ),
        "Failed to delete attachment."
    );
