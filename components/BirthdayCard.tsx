import { Cake } from "lucide-react";
import type { BirthdayWish } from "../api/lib/request/birthdayWishRequest";
import { cakePhotoUrl } from "../utils/files";
import { formatDate } from "../utils/format";

interface BirthdayCardProps {
    wish: BirthdayWish;
    /** show the birthday date badge (used when browsing past wishes) */
    showDate?: boolean;
}

export default function BirthdayCard({ wish, showDate = false }: BirthdayCardProps) {
    return (
        <div className="overflow-hidden bg-white shadow-[0_0_5px_rgba(0,0,0,0.1),0_0_1px_rgba(0,0,0,0.1)]">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-pink-100 via-amber-50 to-sky-100">
                {wish.cakePhoto ? (
                    <a href={cakePhotoUrl(wish.cakePhoto)} target="_blank" rel="noreferrer">
                        <img
                            src={cakePhotoUrl(wish.cakePhoto)}
                            alt={`Cake for ${wish.name}`}
                            className="h-full w-full object-cover"
                        />
                    </a>
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-accent/60">
                        <Cake size={64} strokeWidth={1.25} />
                    </div>
                )}

                {showDate && (
                    <span className="absolute left-2 top-2 rounded bg-accent px-2 py-0.5 text-xs font-bold text-white">
                        {formatDate(wish.date)}
                    </span>
                )}
            </div>

            <div className="p-4 text-center">
                <h4 className="font-heading text-2xl text-brand">{wish.name}</h4>
                <p className="mt-1 text-sm">
                    <span className="text-accent">Department :</span> {wish.department}
                </p>
            </div>
        </div>
    );
}
