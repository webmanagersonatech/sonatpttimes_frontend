import { ReactNode } from "react";
import { formatDate } from "../utils/format";

/** Common shape for birthday + work anniversary entries */
export interface WishItem {
    id: string;
    name: string;
    department: string;
    date: string;
    photoUrl?: string; // empty -> placeholder icon
    badge?: string; // e.g. "5 Years"
}

interface WishCardProps {
    item: WishItem;
    placeholder: ReactNode; // icon shown when there is no photo
    showDate?: boolean; // date badge (when browsing past entries)
    alt?: string;
}

export default function WishCard({ item, placeholder, showDate = false, alt }: WishCardProps) {
    return (
        <div className="overflow-hidden bg-white shadow-[0_0_5px_rgba(0,0,0,0.1),0_0_1px_rgba(0,0,0,0.1)]">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100">
                {item.photoUrl ? (
                    <a href={item.photoUrl} target="_blank" rel="noreferrer">
                        <img
                            src={item.photoUrl}
                            alt={alt || `Photo of ${item.name}`}
                            className="h-full w-full object-cover"
                        />
                    </a>
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-accent/60">
                        {placeholder}
                    </div>
                )}

                {showDate && (
                    <span className="absolute left-2 top-2 rounded bg-accent px-2 py-0.5 text-xs font-bold text-white">
                        {formatDate(item.date)}
                    </span>
                )}
                {item.badge && (
                    <span className="absolute right-2 top-2 rounded bg-brand px-2 py-0.5 text-xs font-bold text-white">
                        {item.badge}
                    </span>
                )}
            </div>

            <div className="p-4 text-center">
                <h4 className="font-heading text-2xl text-brand">{item.name}</h4>
                <p className="mt-1 text-sm">
                    <span className="text-accent">Department :</span> {item.department}
                </p>
            </div>
        </div>
    );
}
