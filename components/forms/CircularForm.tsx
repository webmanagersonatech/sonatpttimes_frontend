import { FormEvent, useState } from "react";
import Link from "next/link";
import { ChevronsLeft, Eye, Pencil, Plus, Trash2, Upload } from "lucide-react";
import toast from "react-hot-toast";
import {
    Attachment,
    Circular,
    addAttachmentsRequest,
    createCircularRequest,
    deleteAttachmentRequest,
    updateCircularRequest,
} from "../../api/lib/request/circularRequest";
import { attachmentFileUrl, circularFileUrl } from "../../utils/files";
import { todayString } from "../../utils/format";

const ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.webp";
const MAX_SIZE = 25 * 1024 * 1024;

interface CircularFormProps {
    mode: "add" | "edit";
    initial?: Circular;
}

type Errors = Partial<Record<"title" | "department" | "date" | "endDate" | "circularFile", string>>;

const tooBig = (files: File[]) => files.some((f) => f.size > MAX_SIZE);

export default function CircularForm({ mode, initial }: CircularFormProps) {
    const isEdit = mode === "edit";
    // Past dates are allowed when editing an existing circular
    const minDate = isEdit ? undefined : todayString();

    const [title, setTitle] = useState(initial?.title || "");
    const [department, setDepartment] = useState(initial?.department || "");
    const [date, setDate] = useState(initial?.date || "");
    const [endDate, setEndDate] = useState(initial?.endDate || "");
    const [circularFile, setCircularFile] = useState<File | null>(null);
    const [newAttachments, setNewAttachments] = useState<File[]>([]);
    const [attachments, setAttachments] = useState<Attachment[]>(initial?.attachments || []);
    const [currentFile, setCurrentFile] = useState(initial?.circularFile || "");

    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [fileKey, setFileKey] = useState(0); // remount file inputs to clear them

    const validate = (): Errors => {
        const e: Errors = {};
        if (!title.trim()) e.title = "Title is required";
        if (!department.trim()) e.department = "Department is required";
        if (!date) e.date = "Date is required";
        if (!endDate) e.endDate = "End Date is required";
        else if (date && endDate < date) e.endDate = "End Date cannot be before Date";
        if (!isEdit && !circularFile) e.circularFile = "Circular file is required";
        if (circularFile && circularFile.size > MAX_SIZE) e.circularFile = "File is too large (max 25 MB)";
        return e;
    };

    const onSubmit = async (ev: FormEvent) => {
        ev.preventDefault();
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length) return;

        if (!isEdit && tooBig(newAttachments)) {
            toast.error("An attachment is too large (max 25 MB each)");
            return;
        }

        const formData = new FormData();
        formData.append("title", title.trim());
        formData.append("department", department.trim());
        formData.append("date", date);
        formData.append("endDate", endDate);
        if (circularFile) formData.append("circularFile", circularFile);
        // on add, attachments go with the form; on edit they are managed separately below
        if (!isEdit) newAttachments.forEach((f) => formData.append("attachments", f));

        try {
            setSaving(true);
            if (isEdit && initial) {
                const res = await updateCircularRequest(initial._id, formData);
                setCurrentFile(res.data.circularFile);
                setCircularFile(null);
                setFileKey((k) => k + 1);
                toast.success(res.message);
            } else {
                const res = await createCircularRequest(formData);
                toast.success(res.message);
                setTitle("");
                setDepartment("");
                setDate("");
                setEndDate("");
                setCircularFile(null);
                setNewAttachments([]);
                setErrors({});
                setFileKey((k) => k + 1);
            }
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setSaving(false);
        }
    };

    const uploadAttachments = async () => {
        if (!initial || newAttachments.length === 0) {
            toast.error("Choose at least one file to upload");
            return;
        }
        if (tooBig(newAttachments)) {
            toast.error("An attachment is too large (max 25 MB each)");
            return;
        }
        try {
            setUploading(true);
            const res = await addAttachmentsRequest(initial._id, newAttachments);
            setAttachments(res.data.attachments);
            setNewAttachments([]);
            setFileKey((k) => k + 1);
            toast.success(res.message);
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setUploading(false);
        }
    };

    const removeAttachment = async (attachment: Attachment) => {
        if (!initial) return;
        try {
            const res = await deleteAttachmentRequest(initial._id, attachment._id);
            setAttachments(res.data.attachments);
            toast.success(res.message);
        } catch (err: any) {
            toast.error(err.message);
        }
    };

    const fieldError = (key: keyof Errors) =>
        errors[key] ? <span className="mt-1 block text-sm text-red-600">{errors[key]}</span> : null;

    const label = "block text-sm font-medium text-gray-700";

    return (
        <div className="min-h-screen p-3">
            <div className="mx-auto max-w-6xl bg-white p-5 shadow-[0_2px_8px_rgba(99,99,99,0.2)]">
                <div className="flex items-center justify-between">
                    <h4 className="flex items-center gap-2 text-xl font-bold">
                        {isEdit ? <Pencil size={20} /> : <Plus size={20} />}
                        {isEdit ? "Update Circular" : "Add Circular"}
                    </h4>
                    <Link href="/admin/circulars" className="brand-btn">
                        <span className="flex items-center gap-1">
                            <ChevronsLeft size={16} /> Back
                        </span>
                    </Link>
                </div>
                <hr className="my-4" />

                <form onSubmit={onSubmit} noValidate>
                    <div className="grid gap-5 md:grid-cols-3">
                        <div>
                            <label className={label}>
                                Title <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="text-input mt-2"
                            />
                            {fieldError("title")}
                        </div>

                        <div>
                            <label className={label}>
                                Department <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                className="text-input mt-2"
                            />
                            {fieldError("department")}
                        </div>

                        <div>
                            <label className={label}>
                                Date <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="date"
                                min={minDate}
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="text-input mt-2"
                            />
                            {fieldError("date")}
                        </div>

                        <div>
                            <label className={label}>
                                End Date <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="date"
                                min={date || minDate}
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="text-input mt-2"
                            />
                            {fieldError("endDate")}
                        </div>

                        <div>
                            <label className={`${label} flex items-center gap-2`}>
                                {isEdit && currentFile && (
                                    <a
                                        href={circularFileUrl(currentFile)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-600"
                                        title="View current file"
                                    >
                                        <Eye size={16} />
                                    </a>
                                )}
                                Circular File {!isEdit && <span className="text-red-600">*</span>}
                            </label>
                            <input
                                key={`main-${fileKey}`}
                                type="file"
                                accept={ACCEPT}
                                onChange={(e) => setCircularFile(e.target.files?.[0] || null)}
                                className="text-input mt-2"
                            />
                            {isEdit && (
                                <span className="mt-1 block text-xs text-gray-500">
                                    Leave empty to keep the current file
                                </span>
                            )}
                            {fieldError("circularFile")}
                        </div>

                        <div>
                            <label className={label}>Other Attachments</label>
                            <div className="mt-2 flex gap-2">
                                <input
                                    key={`att-${fileKey}`}
                                    type="file"
                                    multiple
                                    accept={ACCEPT}
                                    onChange={(e) => setNewAttachments(Array.from(e.target.files || []))}
                                    className="text-input"
                                />
                                {isEdit && (
                                    <button
                                        type="button"
                                        onClick={uploadAttachments}
                                        disabled={uploading}
                                        className="flex shrink-0 items-center bg-blue-600 px-3 text-white hover:bg-blue-700 disabled:opacity-60"
                                        title="Upload attachments"
                                    >
                                        <Upload size={16} />
                                    </button>
                                )}
                            </div>

                            {isEdit && (
                                <div className="mt-3 max-h-60 space-y-2 overflow-y-auto bg-gray-100 p-3">
                                    {attachments.length === 0 && (
                                        <p className="py-3 text-center font-bold">No Attachments !</p>
                                    )}
                                    {attachments.map((a) => (
                                        <div
                                            key={a._id}
                                            className="flex items-center justify-between gap-2 bg-white p-2.5 shadow-sm"
                                        >
                                            <a
                                                href={attachmentFileUrl(a.filename)}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="truncate text-sm text-blue-600 hover:underline"
                                            >
                                                {a.filename}
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => removeAttachment(a)}
                                                className="shrink-0 bg-red-600 p-2 text-white hover:bg-red-700"
                                                title="Delete attachment"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-6">
                        <button type="submit" disabled={saving} className="brand-btn">
                            <span>{saving ? "Saving..." : "Submit"}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
