import AdminLayout from "../../../layouts/AdminLayout";
import CircularForm from "../../../components/forms/CircularForm";

export default function AddCircular() {
    return (
        <AdminLayout title="Add Circular">
            <CircularForm mode="add" />
        </AdminLayout>
    );
}
