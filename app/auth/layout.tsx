import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-5">
            {children}
            <Link href="/" className="text-sm underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors">
                Take me home
            </Link>
        </main>
    );
}
