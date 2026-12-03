import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Camera, Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import FilterBar from "../../../components/FilterBar";
import DateRangeFields from "../../../components/DateRangeFields";
import Pagination from "../../../components/Pagination";
import ConfirmModal from "../../../components/ConfirmModal";
import {
    WorkAnniversary,
    deleteAnniversaryRequest,
    listAnniversariesAdminRequest,
    updateAnniversaryRequest,
} from "../../../api/lib/request/workAnniversaryRequest";
import { anniversaryPhotoUrl } from "../../../utils/files";
import { formatDate, todayString } from "../../../utils/format";
import { useDebounce } from "../../../utils/useDebounce";
import { usePaginatedList } from "../../../utils/usePaginatedList";

export default function ManageWorkAnniversaries() {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [toDelete, setToDelete] = useState<WorkAnniversary | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [uploadingId, setUploadingId] = useState<string | null>(null);

    // one hidden file input shared by every row's "add photo" button
    const photoInput = useRef<HTMLInputElement>(null);
    const photoTarget = useRef<string | null>(null);

    const debouncedSearch = useDebounce(search.trim());
    const today = todayString();

    const { items, pagination, loading, setPage, setPageSize, reload } = usePaginatedList<WorkAnniversary>(
        ({ page, limit }) =>
            listAnniversariesAdminRequest({ page, limit, search: debouncedSearch, startDate, endDate }),
        [debouncedSearch, startDate, endDate]
    );

    const pickPhoto = (id: string) => {
        photoTarget.current = id;
        photoInput.current?.click();
    };

    const onPhotoChosen = async (file?: File) => {
        const id = photoTarget.current;
        if (photoInput.current) photoInput.current.value = "";
        if (!file || !id) return;

        const formData = new FormData();
        formData.append("photo", file);
        try {
            setUploadingId(id);
            const res = await updateAnniversaryRequest(id, formData);
            toast.success(res.message);
            reload();
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setUploadingId(null);
        }
    };

    const confirmDelete = async () => {
        if (!toDelete) return;
        try {
            setDeleting(true);
            const res = await deleteAnniversaryRequest(toDelete._id);
            toast.success(res.message);
            setToDelete(null);
            reload();
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setDeleting(false);
        }
    };

    const status = (date: string) =>
        date === today
            ? { label: "Today", cls: "bg-green-600" }
            : date > today
            ? { label: "Upcoming", cls: "bg-blue-600" }
            : { label: "Done", cls: "bg-gray-500" };

    return (
        <AdminLayout title="Manage Work Anniversaries">
            <input
                ref={photoInput}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.jfif"
                className="hidden"
                onChange={(e) => onPhotoChosen(e.target.files?.[0])}
            />

            <div className="mx-auto max-w-6xl px-3 py-8">
                <FilterBar
                    title="Manage Work Anniversaries"
                    search={search}
                    onSearchChange={setSearch}
                    onReset={() => {
                        setSearch("");
                        setStartDate("");
                        setEndDate("");
                        reload();
                    }}
                    actions={
                        <Link
                            href="/admin/work-anniversaries/add"
                            className="flex items-center justify-center gap-2 bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-dark"
                        >
                            <Plus size={16} /> Add
                        </Link>
                    }
                >
                    <DateRangeFields
                        startDate={startDate}
                        endDate={endDate}
                        onChange={(s, e) => {
                            setStartDate(s);
                            setEndDate(s ? e : "");
                        }}
                    />
                </FilterBar>

                <div className="mt-4 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[820px] text-left text-sm">
                            <thead className="border-b border-gray-200 bg-gray-50 text-gray-700">
                                <tr>
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Department</th>
                                    <th className="p-3">Anniversary</th>
                                    <th className="p-3">Years</th>
                                    <th className="p-3">Photo</th>
                                    <th className="p-3">Status</th>
                                    <th className="w-36 p-3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan={7} className="p-10 text-center text-gray-500">
                                            Loading...
                                        </td>
                                    </tr>
                                ) : items.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="p-10 text-center font-bold">
                                            No work anniversaries found
                                        </td>
                                    </tr>
                                ) : (
                                    items.map((w) => {
                                        const st = status(w.date);
                                        return (
                                            <tr key={w._id} className="border-b border-gray-100 hover:bg-gray-50">
                                                <td className="p-3 font-medium">{w.name}</td>
                                                <td className="p-3">{w.department}</td>
                                                <td className="p-3 whitespace-nowrap">{formatDate(w.date)}</td>
                                                <td className="p-3">{w.years ?? "-"}</td>
                                                <td className="p-3">
                                                    {w.photo ? (
                                                        <a href={anniversaryPhotoUrl(w.photo)} target="_blank" rel="noreferrer">
                                                            <img
                                                                src={anniversaryPhotoUrl(w.photo)}
                                                                alt="Photo"
                                                                className="h-12 w-16 border border-gray-200 object-cover"
                                                            />
                                                        </a>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">Not added</span>
                                                    )}
                                                </td>
                                                <td className="p-3">
                                                    <span className={`rounded px-2 py-0.5 text-xs font-bold text-white ${st.cls}`}>
                                                        {st.label}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => pickPhoto(w._id)}
                                                            disabled={uploadingId === w._id}
                                                            className="bg-blue-600 p-2 text-white hover:bg-blue-700 disabled:opacity-60"
                                                            title={w.photo ? "Replace photo" : "Add photo"}
                                                        >
                                                            <Camera size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => router.push(`/admin/work-anniversaries/${w._id}`)}
                                                            className="bg-brand p-2 text-white hover:bg-brand-light"
                                                            title="Edit"
                                                        >
                                                            <Pencil size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => setToDelete(w)}
                                                            className="bg-red-600 p-2 text-white hover:bg-red-700"
                                                            title="Delete"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    <Pagination
                        pagination={pagination}
                        onPageChange={setPage}
                        onPageSizeChange={setPageSize}
                        pageSizes={[10, 25, 50]}
                    />
                </div>
            </div>

            <ConfirmModal
                isOpen={!!toDelete}
                onClose={() => setToDelete(null)}
                onConfirm={confirmDelete}
                loading={deleting}
                type="delete"
                title="Delete Confirmation"
                message={`Do you want to delete the work anniversary for "${toDelete?.name}"?`}
            />
        </AdminLayout>
    );
}
