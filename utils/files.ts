import { FILE_BASE_URL } from "../api/lib/apiClient";

export const circularFileUrl = (filename: string) =>
    `${FILE_BASE_URL}/uploads/circulars/${filename}`;

export const attachmentFileUrl = (filename: string) =>
    `${FILE_BASE_URL}/uploads/circulars/attachments/${filename}`;

export const cakePhotoUrl = (filename: string) =>
    `${FILE_BASE_URL}/uploads/birthday-wishes/${filename}`;

export const anniversaryPhotoUrl = (filename: string) =>
    `${FILE_BASE_URL}/uploads/work-anniversaries/${filename}`;
