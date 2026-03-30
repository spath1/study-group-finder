import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="h-screen flex flex-col items-center justify-center gap-6 p-5 bg-primary-10">
            {children}
        </main>
    );
}
