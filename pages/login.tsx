import { FormEvent, useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { Home } from "lucide-react";
import toast from "react-hot-toast";
import { loginRequest } from "../api/lib/request/authRequest";

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [touched, setTouched] = useState(false);
    const [loading, setLoading] = useState(false);

    // already signed in -> straight to the admin area
    useEffect(() => {
        if (localStorage.getItem("token")) router.replace("/admin/circulars");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const emailError = !email.trim()
        ? "Email is required."
        : !/^\S+@\S+\.\S+$/.test(email.trim())
        ? "Enter valid email."
        : "";
    const passwordError = !password
        ? "Password is required"
        : password.length < 6
        ? "Password must be at least 6 characters long"
        : "";

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setTouched(true);
        if (emailError || passwordError) return;

        try {
            setLoading(true);
            const res = await loginRequest(email.trim(), password);
            localStorage.setItem("token", res.token);
            toast.success(res.message);
            router.push("/admin/circulars");
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Admin Login | TPT Times</title>
            </Head>

            <div
                className="flex min-h-screen items-center justify-center bg-cover bg-center p-4"
                style={{ backgroundImage: "url('/images/login-bg.jpg')" }}
            >
                <div className="w-full max-w-md bg-white p-6 shadow-xl rounded-xl">
                    <h2 className="mb-5 text-center text-2xl font-bold">TPT Admin Login</h2>

                    <form onSubmit={onSubmit} noValidate>
                        <div className="mb-4">
                            <label htmlFor="email" className="mb-1 block text-sm font-medium">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="username"
                                className="text-input py-3.5"
                            />
                            {touched && emailError && (
                                <small className="text-red-600">{emailError}</small>
                            )}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="mb-1 block text-sm font-medium">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                className="text-input py-3.5"
                            />
                            {touched && passwordError && (
                                <small className="text-red-600">{passwordError}</small>
                            )}
                        </div>

                        <button type="submit" disabled={loading} className="brand-btn w-full">
                            <span>{loading ? "Signing in..." : "Submit"}</span>
                        </button>

                        <Link
                            href="/"
                            className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-700 hover:text-brand"
                        >
                            <Home size={16} /> Go to home
                        </Link>
                    </form>
                </div>
            </div>
        </>
    );
}
