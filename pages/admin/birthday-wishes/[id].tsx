import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import BirthdayWishForm from "../../../components/forms/BirthdayWishForm";
import { BirthdayWish, getWishRequest } from "../../../api/lib/request/birthdayWishRequest";

export default function UpdateBirthdayWish() {
    const router = useRouter();
    const id = router.query.id as string | undefined;
    const [wish, setWish] = useState<BirthdayWish | null>(null);

    useEffect(() => {
        if (!id) return;
        getWishRequest(id)
            .then((res) => setWish(res.data))
            .catch((err: Error) => {
                toast.error(err.message);
                router.replace("/admin/birthday-wishes");
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    return (
        <AdminLayout title="Update Birthday Wish">
            {wish ? (
                <BirthdayWishForm key={wish._id} mode="edit" initial={wish} />
            ) : (
                <p className="p-10 text-center text-gray-500">Loading...</p>
            )}
        </AdminLayout>
    );
}
