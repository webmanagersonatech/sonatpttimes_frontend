import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import CircularForm from "../../../components/forms/CircularForm";
import { Circular, getCircularRequest } from "../../../api/lib/request/circularRequest";

export default function UpdateCircular() {
    const router = useRouter();
    const id = router.query.id as string | undefined;
    const [circular, setCircular] = useState<Circular | null>(null);

    useEffect(() => {
        if (!id) return;
        getCircularRequest(id)
            .then((res) => setCircular(res.data))
            .catch((err: Error) => {
                toast.error(err.message);
                router.replace("/admin/circulars");
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    return (
        <AdminLayout title="Update Circular">
            {circular ? (
                <CircularForm key={circular._id} mode="edit" initial={circular} />
            ) : (
                <p className="p-10 text-center text-gray-500">Loading...</p>
            )}
        </AdminLayout>
    );
}
