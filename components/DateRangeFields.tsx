interface DateRangeFieldsProps {
    startDate: string;
    endDate: string;
    onChange: (startDate: string, endDate: string) => void;
}

/** From only = that exact day; From + To = inclusive range. */
export default function DateRangeFields({ startDate, endDate, onChange }: DateRangeFieldsProps) {
    return (
        <div className="flex gap-2">
            <input
                type="date"
                value={startDate}
                max={endDate || undefined}
                onChange={(e) => onChange(e.target.value, endDate)}
                className="text-input"
                aria-label="From date"
                title="From date"
            />
            <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                disabled={!startDate}
                onChange={(e) => onChange(startDate, e.target.value)}
                className="text-input disabled:bg-gray-100"
                aria-label="To date (optional)"
                title="To date (optional)"
            />
        </div>
    );
}
