import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

interface DrawerProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

export default function Drawer({ isOpen, onClose, children }: DrawerProps) {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen, onClose]);

    return (
        <>
            <div
                onClick={onClose}
                className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
                    isOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
            />
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl transition-transform duration-300 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
                aria-hidden={!isOpen}
            >
                <button
                    onClick={onClose}
                    className="absolute right-3 top-3 p-1 text-gray-500 hover:text-gray-900"
                    aria-label="Close menu"
                >
                    <X size={20} />
                </button>
                {children}
            </aside>
        </>
    );
}
