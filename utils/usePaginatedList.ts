import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import type { ListResponse, Pagination } from "../api/lib/request/circularRequest";

const EMPTY: Pagination = { totalItems: 0, totalPages: 0, currentPage: 1, pageSize: 10 };

/**
 * Fetches a paginated list. The page resets to 1 whenever `deps` change
 * (search text, date range, ...). Stale responses are ignored.
 */
export function usePaginatedList<T>(
    fetcher: (params: { page: number; limit: number }) => Promise<ListResponse<T>>,
    deps: unknown[],
    enabled = true
) {
    const depsKey = JSON.stringify(deps);

    const [items, setItems] = useState<T[]>([]);
    const [pagination, setPagination] = useState<Pagination>(EMPTY);
    const [loading, setLoading] = useState(true);
    const [pageSize, setPageSizeState] = useState(10);
    const [pageState, setPageState] = useState({ key: depsKey, page: 1 });
    const [tick, setTick] = useState(0);

    // page belongs to the current filters; a filter change implicitly resets it to 1
    const page = pageState.key === depsKey ? pageState.page : 1;
    const setPage = useCallback((p: number) => setPageState({ key: depsKey, page: p }), [depsKey]);
    const setPageSize = (size: number) => {
        setPageSizeState(size);
        setPageState({ key: depsKey, page: 1 });
    };
    const reload = () => setTick((t) => t + 1);

    const fetcherRef = useRef(fetcher);
    fetcherRef.current = fetcher;

    useEffect(() => {
        if (!enabled) return;
        let cancelled = false;
        setLoading(true);

        fetcherRef
            .current({ page, limit: pageSize })
            .then((res) => {
                if (cancelled) return;
                // deleted the last row of the last page -> step back one page
                if (res.data.length === 0 && page > 1 && res.pagination.totalPages > 0) {
                    setPage(res.pagination.totalPages);
                    return;
                }
                setItems(res.data);
                setPagination(res.pagination);
                setLoading(false);
            })
            .catch((err: Error) => {
                if (cancelled) return;
                toast.error(err.message);
                setItems([]);
                setPagination(EMPTY);
                setLoading(false);
            });

        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [depsKey, page, pageSize, tick, enabled]);

    return { items, pagination, loading, page, setPage, pageSize, setPageSize, reload };
}
