import { FormEvent, useState } from "react";
import Link from "next/link";
import { ChevronsLeft, Eye, Pencil, Plus } from "lucide-react";
import toast from "react-hot-toast";
import {
    BirthdayBash,
    createBirthdayRequest,
    updateBirthdayRequest,
} from "../../api/lib/request/birthdayRequest";
import { birthdayFileUrl } from "../../utils/files";
import { todayString } from "../../utils/format";

const ACCEPT = ".jpg,.jpeg,.png,.webp,.jfif,.pdf";
const MAX_SIZE = 25 * 1024 * 1024;

interface BirthdayFormProps {
    mode: "add" | "edit";
    initial?: BirthdayBash;
}

type Errors = Partial<Record<"title" | "department" | "date" | "circularFile", string>>;

export default function BirthdayForm({ mode, initial }: BirthdayFormProps) {
    const isEdit = mode === "edit";

    const [title, setTitle] = useState(initial?.title || "");
    const [department, setDepartment] = useState(initial?.department || "");
    const [date, setDate] = useState(initial?.date || "");
    const [circularFile, setCircularFile] = useState<File | null>(null);
    const [currentFile, setCurrentFile] = useState(initial?.circularFile || "");
    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);
    const [fileKey, setFileKey] = useState(0);

    const validate = (): Errors => {
        const e: Errors = {};
        if (!title.trim()) e.title = "Title is required";
        if (!department.trim()) e.department = "Department is required";
        if (!date) e.date = "Date is required";
        if (!isEdit && !circularFile) e.circularFile = "Circular file is required";
        if (circularFile && circularFile.size > MAX_SIZE) e.circularFile = "File is too large (max 25 MB)";
        return e;
    };

    const onSubmit = async (ev: FormEvent) => {
        ev.preventDefault();
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length) return;

        const formData = new FormData();
        formData.append("title", title.trim());
        formData.append("department", department.trim());
        formData.append("date", date);
        if (circularFile) formData.append("circularFile", circularFile);

        try {
            setSaving(true);
            if (isEdit && initial) {
                const res = await updateBirthdayRequest(initial._id, formData);
                setCurrentFile(res.data.circularFile);
                toast.success(res.message);
            } else {
                const res = await createBirthdayRequest(formData);
                toast.success(res.message);
                setTitle("");
                setDepartment("");
                setDate("");
                setErrors({});
            }
            setCircularFile(null);
            setFileKey((k) => k + 1);
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setSaving(false);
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
                        {isEdit ? "Update Birthday Bash" : "Add Birthday Bash"}
                    </h4>
                    <Link href="/admin/birthday-bash" className="brand-btn">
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
                                min={isEdit ? undefined : todayString()}
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="text-input mt-2"
                            />
                            {fieldError("date")}
                        </div>

                        <div>
                            <label className={`${label} flex items-center gap-2`}>
                                {isEdit && currentFile && (
                                    <a
                                        href={birthdayFileUrl(currentFile)}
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
                                key={fileKey}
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
