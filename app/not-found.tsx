import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground items-center justify-center p-6">
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none -z-10" />

            <div className="glass-card max-w-md w-full p-10 rounded-2xl flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center mb-6 text-4xl">
                    🍽️
                </div>

                <h1 className="text-6xl font-bold text-primary mb-2 font-mono">404</h1>
                <h2 className="text-xl font-bold mb-3">Page Not Found</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed text-sm">
                    This dish doesn&apos;t exist on our menu yet. Perhaps it&apos;s still being invented in the quantum kitchen.
                </p>

                <Link
                    href="/"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold text-center shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                >
                    Back to Menu
                </Link>
            </div>
        </div>
    );
}
