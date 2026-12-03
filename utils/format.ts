/** "2026-03-14" -> "14/03/2026" (string based, no timezone surprises) */
export const formatDate = (date?: string) => {
    if (!date) return "";
    const [y, m, d] = date.split("-");
    return y && m && d ? `${d}/${m}/${y}` : date;
};

/** Today as YYYY-MM-DD in the browser's local time */
export const todayString = () => {
    const now = new Date();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${m}-${d}`;
};

export const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

export const monthName = (month: string) =>
    MONTH_NAMES[parseInt(month, 10) - 1] || "";
