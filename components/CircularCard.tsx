import { Eye } from "lucide-react";
import { formatDate } from "../utils/format";

interface CircularCardProps {
    title: string;
    department: string;
    date: string;
    fileUrl: string;
    attachments?: { id: string; url: string }[];
}

export default function CircularCard({
    title,
    department,
    date,
    fileUrl,
    attachments = [],
}: CircularCardProps) {
    return (
        <div className="m-3 bg-white p-4 shadow-[0_0_5px_rgba(0,0,0,0.1),0_0_1px_rgba(0,0,0,0.1)]">
            <div className="grid items-center gap-4 md:grid-cols-12">
                <div className="md:col-span-10">
                    <span className="mb-2 inline-block rounded bg-accent px-2 py-0.5 text-xs font-bold text-white">
                        Date - {formatDate(date)}
                    </span>
                    <h4 className="mb-1 font-heading text-2xl text-brand">{title}</h4>

                    <div className="flex flex-col justify-between gap-1 text-sm md:flex-row">
                        <div>
                            <span className="text-accent">Department :</span> {department}
                        </div>

                        {attachments.length > 0 && (
                            <div className="flex flex-wrap gap-x-3">
                                <span className="text-accent">Attachments :</span>
                                {attachments.map((a, i) => (
                                    <a
                                        key={a.id}
                                        href={a.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        Attachment {i + 1}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-center md:col-span-2">
                    <a
                        href={fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-10 w-12 items-center justify-center bg-blue-600 text-white hover:bg-blue-700"
                        aria-label="View circular"
                        title="View"
                    >
                        <Eye size={18} />
                    </a>
                </div>
            </div>
        </div>
    );
}
