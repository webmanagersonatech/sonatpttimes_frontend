import { AlignLeft } from "lucide-react";

interface TopbarProps {
    onMenuClick: () => void;
    title?: string;
}

export default function Topbar({ onMenuClick, title = "TPT Times" }: TopbarProps) {
    return (
        <header className="flex items-center justify-between bg-white p-3 shadow-[0_7px_29px_rgba(100,100,111,0.2)]">
            <button
                onClick={onMenuClick}
                className="p-2 text-gray-800 hover:bg-gray-100"
                aria-label="Open menu"
            >
                <AlignLeft size={26} />
            </button>

            <h3 className="font-title text-3xl">{title}</h3>

            {/* spacer keeps the title centred */}
            <div className="w-11" />
        </header>
    );
}
