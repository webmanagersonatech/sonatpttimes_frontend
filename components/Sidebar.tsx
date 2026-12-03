import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Award, Cake, CalendarDays, FileText, User } from "lucide-react";
import Drawer from "./Drawer";
import {
    ArchiveYear,
    getArchiveYearsRequest,
} from "../api/lib/request/circularRequest";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

/** Public site drawer: pages + archive filter + admin login */
export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const router = useRouter();
    const [years, setYears] = useState<ArchiveYear[]>([]);
    const [year, setYear] = useState("");
    const [month, setMonth] = useState("");
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        getArchiveYearsRequest()
            .then(setYears)
            .catch(() => setYears([]));
    }, []);

    const months = years.find((y) => y.year === year)?.months || [];

    const linkClass = (active: boolean) =>
        `flex items-center gap-3 p-3 text-gray-700 transition-colors hover:bg-gray-100 ${
            active ? "bg-gray-100 font-bold text-brand" : ""
        }`;

    const onFilter = (e: FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        if (!year || !month) return;
        router.push(`/archive/${year}/${month}`);
        onClose();
    };

    return (
        <Drawer isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col items-center px-4 pt-6">
                <img src="/images/tpt-logo.png" alt="TPT" className="h-36 w-auto" />
                <h5 className="mt-2 font-bold">TPT TIMES</h5>
            </div>

            <nav className="flex-1 overflow-y-auto p-3">
                <Link href="/" onClick={onClose} className={linkClass(router.pathname === "/")}>
                    <FileText size={18} />
                    <span className="font-medium">Latest Circulars</span>
                </Link>
                <Link
                    href="/birthday-wishes"
                    onClick={onClose}
                    className={linkClass(router.pathname === "/birthday-wishes")}
                >
                    <Cake size={18} />
                    <span className="font-medium">Birthday Wishes</span>
                </Link>

                <Link
                    href="/work-anniversaries"
                    onClick={onClose}
                    className={linkClass(router.pathname === "/work-anniversaries")}
                >
                    <Award size={18} />
                    <span className="font-medium">Work Anniversary</span>
                </Link>

                <form onSubmit={onFilter} className="mt-4 bg-gray-100 p-3">
                    <h6 className="flex items-center gap-2 font-bold">
                        <CalendarDays size={16} /> Archives
                    </h6>

                    <label className="mt-3 block text-xs text-gray-500">Year</label>
                    <select
                        value={year}
                        onChange={(e) => {
                            setYear(e.target.value);
                            setMonth("");
                        }}
                        className="text-input mt-1"
                    >
                        <option value="" disabled>
                            -- Select --
                        </option>
                        {years.map((y) => (
                            <option key={y.year} value={y.year}>
                                {y.year}
                            </option>
                        ))}
                    </select>
                    {submitted && !year && <span className="text-xs text-red-600">Year is required</span>}

                    <label className="mt-3 block text-xs text-gray-500">Month</label>
                    <select
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="text-input mt-1"
                    >
                        <option value="" disabled>
                            -- Select --
                        </option>
                        {months.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.name}
                            </option>
                        ))}
                    </select>
                    {submitted && !month && <span className="text-xs text-red-600">Month is required</span>}

                    <button type="submit" className="brand-btn mt-4 !px-4 !py-1.5 text-sm">
                        <span>Filter</span>
                    </button>
                </form>
            </nav>

            <div className="border-t border-gray-200 p-3">
                <Link
                    href="/login"
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100"
                >
                    <User size={18} />
                    <span className="font-bold">Login</span>
                </Link>
            </div>
        </Drawer>
    );
}
