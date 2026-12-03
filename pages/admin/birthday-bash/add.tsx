import AdminLayout from "../../../layouts/AdminLayout";
import BirthdayForm from "../../../components/forms/BirthdayForm";

export default function AddBirthdayBash() {
    return (
        <AdminLayout title="Add Birthday Bash">
            <BirthdayForm mode="add" />
        </AdminLayout>
    );
}
