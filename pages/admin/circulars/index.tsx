import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import FilterBar from "../../../components/FilterBar";
import DateRangeFields from "../../../components/DateRangeFields";
import Pagination from "../../../components/Pagination";
import ConfirmModal from "../../../components/ConfirmModal";
import {
    Circular,
    deleteCircularRequest,
    listCircularsAdminRequest,
} from "../../../api/lib/request/circularRequest";
import { circularFileUrl } from "../../../utils/files";
import { formatDate, todayString } from "../../../utils/format";
import { useDebounce } from "../../../utils/useDebounce";
import { usePaginatedList } from "../../../utils/usePaginatedList";

export default function ManageCirculars() {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [toDelete, setToDelete] = useState<Circular | null>(null);
    const [deleting, setDeleting] = useState(false);

    const debouncedSearch = useDebounce(search.trim());
    const today = todayString();

    const { items, pagination, loading, setPage, setPageSize, reload } = usePaginatedList<Circular>(
        ({ page, limit }) =>
            listCircularsAdminRequest({ page, limit, search: debouncedSearch, startDate, endDate }),
        [debouncedSearch, startDate, endDate]
    );

    const confirmDelete = async () => {
        if (!toDelete) return;
        try {
            setDeleting(true);
            const res = await deleteCircularRequest(toDelete._id);
            toast.success(res.message);
            setToDelete(null);
            reload();
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <AdminLayout title="Manage Circulars">
            <div className="mx-auto max-w-6xl px-3 py-8">
                <FilterBar
                    title="Manage Circulars"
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
                            href="/admin/circulars/add"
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
                                    <th className="p-3">Title</th>
                                    <th className="p-3">Department</th>
                                    <th className="p-3">Circular ID</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Circular</th>
                                    <th className="p-3">Status</th>
                                    <th className="w-28 p-3">Action</th>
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
                                            No circulars found
                                        </td>
                                    </tr>
                                ) : (
                                    items.map((c) => (
                                        <tr key={c._id} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="p-3 font-medium">{c.title}</td>
                                            <td className="p-3">{c.department}</td>
                                            <td className="p-3 whitespace-nowrap">{c.circularId}</td>
                                            <td className="p-3 whitespace-nowrap">{formatDate(c.date)}</td>
                                            <td className="p-3">
                                                <a
                                                    href={circularFileUrl(c.circularFile)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    View Circular
                                                </a>
                                            </td>
                                            <td className="p-3">
                                                {c.endDate >= today ? (
                                                    <span className="rounded bg-green-600 px-2 py-0.5 text-xs font-bold text-white">
                                                        Active
                                                    </span>
                                                ) : (
                                                    <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                                                        In-Active
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-3">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => router.push(`/admin/circulars/${c._id}`)}
                                                        className="bg-brand p-2 text-white hover:bg-brand-light"
                                                        title="Edit"
                                                    >
                                                        <Pencil size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => setToDelete(c)}
                                                        className="bg-red-600 p-2 text-white hover:bg-red-700"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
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
                message={`Do you want to delete "${toDelete?.title}"? Its files and attachments will be removed too.`}
            />
        </AdminLayout>
    );
}
