import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Pagination as PaginationData } from "../api/lib/request/circularRequest";

interface PaginationProps {
    pagination: PaginationData;
    onPageChange: (page: number) => void;
    onPageSizeChange: (size: number) => void;
    pageSizes?: number[];
}

// 1 … 4 5 [6] 7 8 … 20
const pageWindow = (current: number, total: number): (number | "…")[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages: (number | "…")[] = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) pages.push("…");
    for (let p = start; p <= end; p++) pages.push(p);
    if (end < total - 1) pages.push("…");
    pages.push(total);
    return pages;
};

export default function Pagination({
    pagination,
    onPageChange,
    onPageSizeChange,
    pageSizes = [10, 20, 30],
}: PaginationProps) {
    const { totalItems, totalPages, currentPage, pageSize } = pagination;
    if (totalItems === 0) return null;

    const from = (currentPage - 1) * pageSize + 1;
    const to = Math.min(currentPage * pageSize, totalItems);

    const btn =
        "flex h-8 min-w-8 items-center justify-center px-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40";

    return (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 text-sm text-gray-600 sm:flex-row">
            <span>
                Showing {from}–{to} of {totalItems}
            </span>

            <div className="flex items-center gap-1">
                <button
                    className={`${btn} hover:bg-gray-100`}
                    disabled={currentPage <= 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    aria-label="Previous page"
                >
                    <ChevronLeft size={16} />
                </button>

                {pageWindow(currentPage, totalPages).map((p, i) =>
                    p === "…" ? (
                        <span key={`gap-${i}`} className="px-1">
                            …
                        </span>
                    ) : (
                        <button
                            key={p}
                            onClick={() => onPageChange(p)}
                            className={`${btn} ${
                                p === currentPage ? "bg-brand font-bold text-white" : "hover:bg-gray-100"
                            }`}
                        >
                            {p}
                        </button>
                    )
                )}

                <button
                    className={`${btn} hover:bg-gray-100`}
                    disabled={currentPage >= totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    aria-label="Next page"
                >
                    <ChevronRight size={16} />
                </button>
            </div>

            <label className="flex items-center gap-2">
                Rows
                <select
                    value={pageSize}
                    onChange={(e) => onPageSizeChange(Number(e.target.value))}
                    className="border border-gray-300 bg-white px-2 py-1"
                >
                    {pageSizes.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    );
}
