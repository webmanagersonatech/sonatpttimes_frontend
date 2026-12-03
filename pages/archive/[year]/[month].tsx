import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import PublicLayout from "../../../layouts/PublicLayout";
import FilterBar from "../../../components/FilterBar";
import CircularCard from "../../../components/CircularCard";
import Pagination from "../../../components/Pagination";
import { Circular, getArchiveCircularsRequest } from "../../../api/lib/request/circularRequest";
import { attachmentFileUrl, circularFileUrl } from "../../../utils/files";
import { monthName } from "../../../utils/format";
import { useDebounce } from "../../../utils/useDebounce";
import { usePaginatedList } from "../../../utils/usePaginatedList";

export default function Archive() {
    const router = useRouter();
    const year = String(router.query.year || "");
    const month = String(router.query.month || "").padStart(2, "0");
    const valid = router.isReady && /^\d{4}$/.test(year) && /^(0[1-9]|1[0-2])$/.test(month);

    const [search, setSearch] = useState("");
    const [day, setDay] = useState(""); // YYYY-MM-DD within the selected month

    // switching to another month (from the sidebar) clears the filters
    useEffect(() => {
        setSearch("");
        setDay("");
    }, [year, month]);

    const debouncedSearch = useDebounce(search.trim());

    const lastDay = valid ? new Date(Number(year), Number(month), 0).getDate() : 31;
    const minDate = `${year}-${month}-01`;
    const maxDate = `${year}-${month}-${String(lastDay).padStart(2, "0")}`;

    const { items, pagination, loading, setPage, setPageSize } = usePaginatedList<Circular>(
        ({ page, limit }) =>
            getArchiveCircularsRequest({
                year,
                month,
                day: day ? day.slice(8, 10) : undefined,
                search: debouncedSearch,
                page,
                limit,
            }),
        [year, month, day, debouncedSearch],
        valid
    );

    const heading = valid ? `${monthName(month)} ${year}` : "Archive";

    return (
        <PublicLayout title={heading}>
            <div className="mx-auto max-w-6xl px-3 py-8">
                <FilterBar
                    title={heading}
                    search={search}
                    onSearchChange={setSearch}
                    onReset={() => {
                        setSearch("");
                        setDay("");
                    }}
                >
                    <input
                        type="date"
                        value={day}
                        min={minDate}
                        max={maxDate}
                        onChange={(e) => setDay(e.target.value)}
                        className="text-input sm:max-w-44"
                        aria-label="Filter by day"
                        title="Filter by day"
                    />
                </FilterBar>

                <div className="mt-4 bg-gray-100 shadow-sm">
                    {router.isReady && !valid ? (
                        <h6 className="p-10 text-center font-bold">Invalid archive link</h6>
                    ) : loading ? (
                        <p className="p-10 text-center text-gray-500">Loading...</p>
                    ) : items.length === 0 ? (
                        <h6 className="p-10 text-center font-bold">
                            No circulars are available for {heading} !
                        </h6>
                    ) : (
                        items.map((c) => (
                            <CircularCard
                                key={c._id}
                                title={c.title}
                                department={c.department}
                                date={c.date}
                                fileUrl={circularFileUrl(c.circularFile)}
                                attachments={c.attachments.map((a) => ({
                                    id: a._id,
                                    url: attachmentFileUrl(a.filename),
                                }))}
                            />
                        ))
                    )}

                    <Pagination
                        pagination={pagination}
                        onPageChange={setPage}
                        onPageSizeChange={setPageSize}
                    />
                </div>
            </div>
        </PublicLayout>
    );
}
