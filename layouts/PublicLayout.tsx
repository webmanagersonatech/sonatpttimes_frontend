import { ReactNode, useState } from "react";
import Head from "next/head";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

interface PublicLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function PublicLayout({ children, title }: PublicLayoutProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <Head>
                <title>{title ? `${title} | TPT Times` : "TPT Times"}</title>
            </Head>

            <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
            <Topbar onMenuClick={() => setMenuOpen(true)} />

            <main className="min-h-screen">{children}</main>

            <Footer />
        </>
    );
}
