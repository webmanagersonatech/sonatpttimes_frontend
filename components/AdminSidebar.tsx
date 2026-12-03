import Link from "next/link";
import { useRouter } from "next/router";
import { Award, Cake, FileText, LogOut, Pencil, Plus } from "lucide-react";
import Drawer from "./Drawer";

interface AdminSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    username?: string;
    onLogout: () => void;
}

const sections = [
    {
        name: "Circular",
        icon: FileText,
        base: "/admin/circulars",
        links: [
            { name: "Add New", href: "/admin/circulars/add", icon: Plus },
            { name: "Manage", href: "/admin/circulars", icon: Pencil },
        ],
    },
    {
        name: "Birthday Wishes",
        icon: Cake,
        base: "/admin/birthday-wishes",
        links: [
            { name: "Add New", href: "/admin/birthday-wishes/add", icon: Plus },
            { name: "Manage", href: "/admin/birthday-wishes", icon: Pencil },
        ],
    },
    {
        name: "Work Anniversary",
        icon: Award,
        base: "/admin/work-anniversaries",
        links: [
            { name: "Add New", href: "/admin/work-anniversaries/add", icon: Plus },
            { name: "Manage", href: "/admin/work-anniversaries", icon: Pencil },
        ],
    },
];

export default function AdminSidebar({ isOpen, onClose, username, onLogout }: AdminSidebarProps) {
    const router = useRouter();

    return (
        <Drawer isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col items-center px-4 pt-6">
                <img src="/images/tpt-logo.png" alt="TPT" className="h-36 w-auto" />
                <h5 className="mt-2 font-bold">TPT TIMES ADMIN</h5>
            </div>

            <nav className="flex-1 space-y-4 overflow-y-auto p-3">
                <p className="px-3 text-xs font-bold tracking-wide text-gray-500">MENU</p>

                {sections.map((section) => (
                    <div key={section.name}>
                        <div className="flex items-center gap-3 px-3 py-2 font-medium text-gray-800">
                            <section.icon size={18} />
                            {section.name}
                        </div>
                        <div className="ml-4">
                            {section.links.map((link) => {
                                const active = router.asPath === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={onClose}
                                        className={`flex items-center gap-3 p-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-100 ${
                                            active ? "bg-gray-100 font-bold text-brand" : ""
                                        }`}
                                    >
                                        <link.icon size={15} />
                                        {link.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="border-t border-gray-200 p-3">
                <div className="flex items-center gap-3 p-2">
                    <img src="/images/tpt-logo.png" alt="" className="h-10 w-10 rounded-full border object-cover" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">{username || "TPT Admin"}</p>
                        <button
                            onClick={onLogout}
                            className="flex items-center gap-1 text-xs text-gray-600 hover:text-accent"
                        >
                            <LogOut size={12} /> Logout
                        </button>
                    </div>
                </div>
            </div>
        </Drawer>
    );
}
