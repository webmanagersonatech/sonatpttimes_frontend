import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import toast from "react-hot-toast";
import PublicLayout from "../layouts/PublicLayout";
import FilterBar from "../components/FilterBar";
import DateRangeFields from "../components/DateRangeFields";
import WishCard, { WishItem } from "../components/WishCard";
import WishPopup from "../components/WishPopup";
import Pagination from "../components/Pagination";
import {
    WorkAnniversary,
    getTodayAnniversariesRequest,
    searchAnniversariesRequest,
} from "../api/lib/request/workAnniversaryRequest";
import { anniversaryPhotoUrl } from "../utils/files";
import { useDebounce } from "../utils/useDebounce";
import { usePaginatedList } from "../utils/usePaginatedList";

const toItem = (w: WorkAnniversary): WishItem => ({
    id: w._id,
    name: w.name,
    department: w.department,
    date: w.date,
    photoUrl: w.photo ? anniversaryPhotoUrl(w.photo) : undefined,
    badge: w.years ? `${w.years} ${w.years === 1 ? "Year" : "Years"}` : undefined,
});

const placeholder = <Award size={64} strokeWidth={1.25} />;

const seenKey = (date: string) => `tpt-anniversary-popup-${date}`;

export default function WorkAnniversariesPage() {
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [today, setToday] = useState<WorkAnniversary[]>([]);
    const [todayDate, setTodayDate] = useState("");
    const [todayLoading, setTodayLoading] = useState(true);
    const [popupOpen, setPopupOpen] = useState(false);

    const debouncedSearch = useDebounce(search.trim());
    const filtered = Boolean(debouncedSearch || startDate);

    // today's work anniversaries -> open the popup once per day per browser session
    useEffect(() => {
        getTodayAnniversariesRequest()
            .then((res) => {
                setToday(res.data);
                setTodayDate(res.date);
                if (res.data.length > 0) {
                    let seen = false;
                    try {
                        seen = sessionStorage.getItem(seenKey(res.date)) === "1";
                    } catch {}
                    if (!seen) setPopupOpen(true);
                }
            })
            .catch((err: Error) => toast.error(err.message))
            .finally(() => setTodayLoading(false));
    }, []);

    const closePopup = () => {
        setPopupOpen(false);
        try {
            if (todayDate) sessionStorage.setItem(seenKey(todayDate), "1");
        } catch {}
    };

    // past / searched wishes (only fetched when a filter is used)
    const { items, pagination, loading, setPage, setPageSize } = usePaginatedList<WorkAnniversary>(
        ({ page, limit }) =>
            searchAnniversariesRequest({ page, limit, search: debouncedSearch, startDate, endDate }),
        [debouncedSearch, startDate, endDate],
        filtered
    );

    const reset = () => {
        setSearch("");
        setStartDate("");
        setEndDate("");
    };

    return (
        <PublicLayout title="Work Anniversary">
            <WishPopup
                isOpen={popupOpen}
                onClose={closePopup}
                items={today.map(toItem)}
                heading="Happy Work Anniversary!"
                subtitleOne="Thank you for your dedication and service"
                subtitleMany={(n) => `${n} colleagues are celebrating work anniversaries today`}
                headerIcon={<Award size={34} />}
                placeholder={placeholder}
                buttonText="Congratulations 🎉"
            />

            <div className="mx-auto max-w-6xl px-3 py-8">
                <FilterBar
                    title="Work Anniversary"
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

                <div className="mt-4 bg-gray-100 p-4 shadow-sm">
                    {!filtered ? (
                        // ---- today ----
                        todayLoading ? (
                            <p className="p-10 text-center text-gray-500">Loading...</p>
                        ) : today.length === 0 ? (
                            <div className="p-10 text-center">
                                <Award className="mx-auto mb-2 text-gray-400" size={44} strokeWidth={1.25} />
                                <h6 className="font-bold">No work anniversaries today</h6>
                                <p className="mt-1 text-sm text-gray-500">
                                    Search by name or pick a date to see earlier work anniversaries.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                    <h5 className="font-heading text-xl text-brand">
                                        Today&apos;s Work Anniversaries ({today.length})
                                    </h5>
                                    <button onClick={() => setPopupOpen(true)} className="brand-btn !py-1.5 text-sm">
                                        <span className="flex items-center gap-2">
                                            <Award size={16} /> Show popup
                                        </span>
                                    </button>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {today.map((w) => (
                                        <WishCard key={w._id} item={toItem(w)} placeholder={placeholder} alt={`Photo of ${w.name}`} />
                                    ))}
                                </div>
                            </>
                        )
                    ) : // ---- search results ----
                    loading ? (
                        <p className="p-10 text-center text-gray-500">Loading...</p>
                    ) : items.length === 0 ? (
                        <h6 className="p-10 text-center font-bold">No work anniversaries found !</h6>
                    ) : (
                        <>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {items.map((w) => (
                                    <WishCard key={w._id} item={toItem(w)} placeholder={placeholder} alt={`Photo of ${w.name}`} showDate />
                                ))}
                            </div>
                            <div className="mt-4 bg-white">
                                <Pagination
                                    pagination={pagination}
                                    onPageChange={setPage}
                                    onPageSizeChange={setPageSize}
                                    pageSizes={[9, 18, 30]}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </PublicLayout>
    );
}
