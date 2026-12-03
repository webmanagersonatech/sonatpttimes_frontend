import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "../../../layouts/AdminLayout";
import BirthdayForm from "../../../components/forms/BirthdayForm";
import { BirthdayBash, getBirthdayRequest } from "../../../api/lib/request/birthdayRequest";

export default function UpdateBirthdayBash() {
    const router = useRouter();
    const id = router.query.id as string | undefined;
    const [birthday, setBirthday] = useState<BirthdayBash | null>(null);

    useEffect(() => {
        if (!id) return;
        getBirthdayRequest(id)
            .then((res) => setBirthday(res.data))
            .catch((err: Error) => {
                toast.error(err.message);
                router.replace("/admin/birthday-bash");
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    return (
        <AdminLayout title="Update Birthday Bash">
            {birthday ? (
                <BirthdayForm key={birthday._id} mode="edit" initial={birthday} />
            ) : (
                <p className="p-10 text-center text-gray-500">Loading...</p>
            )}
        </AdminLayout>
    );
}
