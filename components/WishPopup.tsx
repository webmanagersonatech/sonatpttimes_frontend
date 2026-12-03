import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import WishCard, { WishItem } from "./WishCard";

interface WishPopupProps {
    isOpen: boolean;
    onClose: () => void;
    items: WishItem[]; // everyone celebrating today
    heading: string; // "Happy Birthday!"
    subtitleOne: string;
    subtitleMany: (count: number) => string;
    headerIcon: ReactNode;
    placeholder: ReactNode;
    buttonText?: string;
}

const COLORS = ["#bd0039", "#003a63", "#f5b301", "#16a34a", "#ec4899", "#0ea5e9"];

export default function WishPopup({
    isOpen,
    onClose,
    items,
    heading,
    subtitleOne,
    subtitleMany,
    headerIcon,
    placeholder,
    buttonText = "Send Wishes 🎉",
}: WishPopupProps) {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen, onClose]);

    if (!isOpen || items.length === 0) return null;

    const many = items.length > 1;

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/60" onClick={onClose} />

            <div
                className={`popup-pop relative flex max-h-[90vh] w-full flex-col overflow-hidden bg-white shadow-2xl ${
                    many ? "max-w-3xl" : "max-w-sm"
                }`}
            >
                {/* header */}
                <div className="relative bg-gradient-to-r from-brand via-brand-light to-accent px-6 pb-5 pt-6 text-center text-white">
                    <div className="confetti" aria-hidden>
                        {Array.from({ length: 28 }).map((_, i) => (
                            <span
                                key={i}
                                style={{
                                    left: `${(i * 37) % 100}%`,
                                    background: COLORS[i % COLORS.length],
                                    animationDelay: `${(i % 9) * 0.35}s`,
                                    animationDuration: `${3 + (i % 5) * 0.5}s`,
                                }}
                            />
                        ))}
                    </div>

                    <button
                        onClick={onClose}
                        className="absolute right-3 top-3 z-10 p-1 text-white/80 hover:text-white"
                        aria-label="Close"
                    >
                        <X size={20} />
                    </button>

                    <div className="mx-auto mb-1 flex justify-center">{headerIcon}</div>
                    <h2 className="font-title text-3xl">{heading}</h2>
                    <p className="mt-1 text-sm text-white/85">
                        {many ? subtitleMany(items.length) : subtitleOne}
                    </p>
                </div>

                {/* everyone celebrating today */}
                <div className="overflow-y-auto bg-gray-50 p-4">
                    <div
                        className={`grid gap-4 ${
                            items.length === 1
                                ? "grid-cols-1"
                                : items.length === 2
                                ? "grid-cols-1 sm:grid-cols-2"
                                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        }`}
                    >
                        {items.map((item) => (
                            <WishCard key={item.id} item={item} placeholder={placeholder} />
                        ))}
                    </div>
                </div>

                <div className="border-t border-gray-200 bg-white p-3 text-center">
                    <button onClick={onClose} className="brand-btn">
                        <span>{buttonText}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
