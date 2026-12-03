import { ReactNode } from "react";
import { RefreshCw, Search } from "lucide-react";

interface FilterBarProps {
    title: string;
    search: string;
    onSearchChange: (value: string) => void;
    onReset: () => void;
    /** date controls etc. */
    children?: ReactNode;
    /** extra buttons shown at the far right (e.g. "Add") */
    actions?: ReactNode;
}

export default function FilterBar({
    title,
    search,
    onSearchChange,
    onReset,
    children,
    actions,
}: FilterBarProps) {
    return (
        <div className="filter-bar">
            <div className="grid items-center gap-3 lg:grid-cols-12">
                <h3 className="text-center text-xl font-bold text-white lg:col-span-4">{title}</h3>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-8">
                    <div className="relative flex-1">
                        <Search
                            size={16}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="Search..."
                            className="text-input pl-9"
                        />
                    </div>

                    {children}

                    <button
                        onClick={onReset}
                        className="flex items-center justify-center gap-2 bg-white/10 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/20"
                        title="Reset filters"
                    >
                        <RefreshCw size={16} />
                        <span className="sm:hidden">Reset</span>
                    </button>

                    {actions}
                </div>
            </div>
        </div>
    );
}
