import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Camera, ChevronsLeft, Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
    BirthdayWish,
    createWishRequest,
    updateWishRequest,
} from "../../api/lib/request/birthdayWishRequest";
import { cakePhotoUrl } from "../../utils/files";
import { todayString } from "../../utils/format";

const ACCEPT = ".jpg,.jpeg,.png,.webp,.jfif";
const MAX_SIZE = 25 * 1024 * 1024;

interface BirthdayWishFormProps {
    mode: "add" | "edit";
    initial?: BirthdayWish;
}

type Errors = Partial<Record<"name" | "department" | "date" | "cakePhoto", string>>;

export default function BirthdayWishForm({ mode, initial }: BirthdayWishFormProps) {
    const isEdit = mode === "edit";

    const [name, setName] = useState(initial?.name || "");
    const [department, setDepartment] = useState(initial?.department || "");
    const [date, setDate] = useState(initial?.date || "");
    const [photo, setPhoto] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [currentPhoto, setCurrentPhoto] = useState(initial?.cakePhoto || "");
    const [removePhoto, setRemovePhoto] = useState(false);
    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);
    const [fileKey, setFileKey] = useState(0);

    // local preview of the chosen photo
    useEffect(() => {
        if (!photo) {
            setPreview("");
            return;
        }
        const url = URL.createObjectURL(photo);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [photo]);

    const validate = (): Errors => {
        const e: Errors = {};
        if (!name.trim()) e.name = "Name is required";
        if (!department.trim()) e.department = "Department is required";
        if (!date) e.date = "Birthday date is required";
        if (photo && photo.size > MAX_SIZE) e.cakePhoto = "Photo is too large (max 25 MB)";
        return e;
    };

    const clearPhotoInput = () => {
        setPhoto(null);
        setFileKey((k) => k + 1);
    };

    const onSubmit = async (ev: FormEvent) => {
        ev.preventDefault();
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length) return;

        const formData = new FormData();
        formData.append("name", name.trim());
        formData.append("department", department.trim());
        formData.append("date", date);
        if (photo) formData.append("cakePhoto", photo);
        else if (isEdit && removePhoto) formData.append("removePhoto", "true");

        try {
            setSaving(true);
            if (isEdit && initial) {
                const res = await updateWishRequest(initial._id, formData);
                setCurrentPhoto(res.data.cakePhoto);
                setRemovePhoto(false);
                toast.success(res.message);
            } else {
                const res = await createWishRequest(formData);
                toast.success(res.message);
                setName("");
                setDepartment("");
                setDate("");
                setErrors({});
            }
            clearPhotoInput();
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setSaving(false);
        }
    };

    const fieldError = (key: keyof Errors) =>
        errors[key] ? <span className="mt-1 block text-sm text-red-600">{errors[key]}</span> : null;

    const label = "block text-sm font-medium text-gray-700";
    const shownPhoto = preview || (currentPhoto && !removePhoto ? cakePhotoUrl(currentPhoto) : "");

    return (
        <div className="min-h-screen p-3">
            <div className="mx-auto max-w-6xl bg-white p-5 shadow-[0_2px_8px_rgba(99,99,99,0.2)]">
                <div className="flex items-center justify-between">
                    <h4 className="flex items-center gap-2 text-xl font-bold">
                        {isEdit ? <Pencil size={20} /> : <Plus size={20} />}
                        {isEdit ? "Update Birthday Wish" : "Add Birthday Wish"}
                    </h4>
                    <Link href="/admin/birthday-wishes" className="brand-btn">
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
                                Name <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="text-input mt-2"
                            />
                            {fieldError("name")}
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
                                Birthday Date <span className="text-red-600">*</span>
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
                    </div>

                    {/* optional cake photo */}
                    <div className="mt-6 max-w-md">
                        <label className={`${label} flex items-center gap-2`}>
                            <Camera size={16} /> Cake Received Photo{" "}
                            <span className="text-xs font-normal text-gray-500">(optional)</span>
                        </label>
                        <input
                            key={fileKey}
                            type="file"
                            accept={ACCEPT}
                            onChange={(e) => {
                                setPhoto(e.target.files?.[0] || null);
                                setRemovePhoto(false);
                            }}
                            className="text-input mt-2"
                        />
                        <span className="mt-1 block text-xs text-gray-500">
                            You can leave this empty now and add the photo in the evening, after the
                            cake is received (Manage &rarr; edit).
                        </span>
                        {fieldError("cakePhoto")}

                        {shownPhoto && (
                            <div className="mt-3">
                                <img
                                    src={shownPhoto}
                                    alt="Cake"
                                    className="aspect-[4/3] w-full max-w-xs border border-gray-200 object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (photo) clearPhotoInput();
                                        else setRemovePhoto(true);
                                    }}
                                    className="mt-2 flex items-center gap-1 text-sm text-red-600 hover:underline"
                                >
                                    <Trash2 size={14} /> {photo ? "Discard selected photo" : "Remove photo"}
                                </button>
                            </div>
                        )}
                        {removePhoto && currentPhoto && !photo && (
                            <p className="mt-2 text-xs text-amber-600">
                                The photo will be removed when you press Submit.
                            </p>
                        )}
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
