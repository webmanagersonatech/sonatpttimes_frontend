import AdminLayout from "../../../layouts/AdminLayout";
import WorkAnniversaryForm from "../../../components/forms/WorkAnniversaryForm";

export default function AddWorkAnniversary() {
    return (
        <AdminLayout title="Add Work Anniversary">
            <WorkAnniversaryForm mode="add" />
        </AdminLayout>
    );
}
