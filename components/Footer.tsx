export default function Footer() {
    return (
        <footer className="bg-brand p-4 text-white shadow-[0_2px_16px_rgba(14,30,37,0.32)]">
            <p className="text-center">
                &copy; {new Date().getFullYear()} Thiagarajar Polytechnic College. All rights reserved.
            </p>
            <p className="mt-1 text-center text-xs text-yellow-400">
                Powered by Sona Comm - Web, Sona College of Technology
            </p>
        </footer>
    );
}
