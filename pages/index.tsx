import { useState } from "react";
import PublicLayout from "../layouts/PublicLayout";
import FilterBar from "../components/FilterBar";
import DateRangeFields from "../components/DateRangeFields";
import CircularCard from "../components/CircularCard";
import Pagination from "../components/Pagination";
import {
    Circular,
    getLatestCircularsRequest,
    searchCircularsRequest,
} from "../api/lib/request/circularRequest";
import { attachmentFileUrl, circularFileUrl } from "../utils/files";
import { useDebounce } from "../utils/useDebounce";
import { usePaginatedList } from "../utils/usePaginatedList";

export default function LatestCirculars() {
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const debouncedSearch = useDebounce(search.trim());
    // No filter -> only circulars that are still active. Any filter -> search everything.
    const filtered = Boolean(debouncedSearch || startDate);

    const { items, pagination, loading, setPage, setPageSize, reload } = usePaginatedList<Circular>(
        ({ page, limit }) =>
            filtered
                ? searchCircularsRequest({ page, limit, search: debouncedSearch, startDate, endDate })
                : getLatestCircularsRequest({ page, limit }),
        [debouncedSearch, startDate, endDate]
    );

    const reset = () => {
        setSearch("");
        setStartDate("");
        setEndDate("");
        reload();
    };

    return (
        <PublicLayout title="Latest Circulars">
            <div className="mx-auto max-w-6xl px-3 py-8">
                <FilterBar
                    title="Latest Circulars"
                    search={search}
                    onSearchChange={setSearch}
                    onReset={reset}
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

                <div className="mt-4 bg-gray-100 shadow-sm">
                    {loading ? (
                        <p className="p-10 text-center text-gray-500">Loading...</p>
                    ) : items.length === 0 ? (
                        <h6 className="p-10 text-center font-bold">No circulars are available !</h6>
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
