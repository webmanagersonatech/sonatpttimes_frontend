import { ReactNode, useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import AdminSidebar from "../components/AdminSidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { getProfileRequest } from "../api/lib/request/authRequest";

interface AdminLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const [checked, setChecked] = useState(false);
    const [username, setUsername] = useState("");

    // Client-side guard: no token -> login. (Invalid/expired tokens are caught by the axios interceptor.)
    useEffect(() => {
        if (!localStorage.getItem("token")) {
            router.replace("/login");
            return;
        }
        setChecked(true);

        getProfileRequest()
            .then((res) => setUsername(res.user.username))
            .catch(() => {});
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        router.replace("/login");
    };

    if (!checked) return null;

    return (
        <>
            <Head>
                <title>{title ? `${title} | TPT Admin` : "TPT Admin"}</title>
            </Head>

            <AdminSidebar
                isOpen={menuOpen}
                onClose={() => setMenuOpen(false)}
                username={username}
                onLogout={logout}
            />
            <Topbar onMenuClick={() => setMenuOpen(true)} title="TPT Times Admin" />

            <main className="min-h-screen bg-gray-100">{children}</main>

            <Footer />
        </>
    );
}
