import { useState } from "react";
import PublicLayout from "../layouts/PublicLayout";
import FilterBar from "../components/FilterBar";
import DateRangeFields from "../components/DateRangeFields";
import CircularCard from "../components/CircularCard";
import Pagination from "../components/Pagination";
import {
    BirthdayBash,
    getTodayBirthdaysRequest,
    searchBirthdaysRequest,
} from "../api/lib/request/birthdayRequest";
import { birthdayFileUrl } from "../utils/files";
import { useDebounce } from "../utils/useDebounce";
import { usePaginatedList } from "../utils/usePaginatedList";

export default function BirthdayBashPage() {
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const debouncedSearch = useDebounce(search.trim());
    // No filter -> today's birthdays. Any filter -> search all.
    const filtered = Boolean(debouncedSearch || startDate);

    const { items, pagination, loading, setPage, setPageSize, reload } = usePaginatedList<BirthdayBash>(
        ({ page, limit }) =>
            filtered
                ? searchBirthdaysRequest({ page, limit, search: debouncedSearch, startDate, endDate })
                : getTodayBirthdaysRequest({ page, limit }),
        [debouncedSearch, startDate, endDate]
    );

    const reset = () => {
        setSearch("");
        setStartDate("");
        setEndDate("");
        reload();
    };

    return (
        <PublicLayout title="Birthday Bash">
            <div className="mx-auto max-w-6xl px-3 py-8">
                <FilterBar
                    title="Birthday Bash"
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
                        <h6 className="p-10 text-center font-bold">No Birthdays !</h6>
                    ) : (
                        items.map((b) => (
                            <CircularCard
                                key={b._id}
                                title={b.title}
                                department={b.department}
                                date={b.date}
                                fileUrl={birthdayFileUrl(b.circularFile)}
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
