import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import WorkAnniversaryForm from "../../../components/forms/WorkAnniversaryForm";
import { WorkAnniversary, getAnniversaryRequest } from "../../../api/lib/request/workAnniversaryRequest";

export default function UpdateWorkAnniversary() {
    const router = useRouter();
    const id = router.query.id as string | undefined;
    const [wish, setWish] = useState<WorkAnniversary | null>(null);

    useEffect(() => {
        if (!id) return;
        getAnniversaryRequest(id)
            .then((res) => setWish(res.data))
            .catch((err: Error) => {
                toast.error(err.message);
                router.replace("/admin/work-anniversaries");
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    return (
        <AdminLayout title="Update Work Anniversary">
            {wish ? (
                <WorkAnniversaryForm key={wish._id} mode="edit" initial={wish} />
            ) : (
                <p className="p-10 text-center text-gray-500">Loading...</p>
            )}
        </AdminLayout>
    );
}
