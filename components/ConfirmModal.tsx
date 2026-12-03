import Modal from "./Modal";
import { AlertTriangle, Trash2 } from "lucide-react";

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message?: string;
    loading?: boolean;
    type?: "delete" | "warning";
    confirmText?: string;
}

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title = "Confirm Action",
    message = "Are you sure?",
    loading = false,
    type = "warning",
    confirmText,
}: ConfirmModalProps) {
    const isDelete = type === "delete";
    const Icon = isDelete ? Trash2 : AlertTriangle;

    return (
        <Modal isOpen={isOpen} onClose={loading ? () => {} : onClose} title={title}>
            <div className="flex gap-4">
                <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        isDelete ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                    }`}
                >
                    <Icon size={20} />
                </div>
                <p className="pt-2 text-sm text-gray-600">{message}</p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
                <button
                    onClick={onClose}
                    disabled={loading}
                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    disabled={loading}
                    className={`px-4 py-2 text-sm font-medium text-white disabled:opacity-60 ${
                        isDelete ? "bg-red-600 hover:bg-red-700" : "bg-amber-600 hover:bg-amber-700"
                    }`}
                >
                    {loading ? "Please wait..." : confirmText || (isDelete ? "Delete" : "Confirm")}
                </button>
            </div>
        </Modal>
    );
}
