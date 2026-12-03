import AdminLayout from "../../../layouts/AdminLayout";
import BirthdayWishForm from "../../../components/forms/BirthdayWishForm";

export default function AddBirthdayWish() {
    return (
        <AdminLayout title="Add Birthday Wish">
            <BirthdayWishForm mode="add" />
        </AdminLayout>
    );
}
