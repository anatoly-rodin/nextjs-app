import { type ReactNode } from "react";
import Link from 'next/link'

interface DashboardLayoutProps {
    children: ReactNode,
}

export default function DashboardLayout({ children }: Readonly<DashboardLayoutProps>) {
    return (
        <div className="flex flex-row min-h-[calc(100vh-2rem)] m-4 border-4 border-blue-500 rounded-xl overflow-hidden">
            <aside className="flex flex-col w-64 p-6 border-r bg-blue-50">
                <div className="mb-8 text-xs font-bold text-blue-500 uppercase tracking-widest font-sans">
                    Dashboard Layout
                </div>
                <nav className="flex flex-col gap-4">
                    <span className="font-bold text-sm text-zinc-400">Навигация</span>
                </nav>

                <Link href="/dashboard" className="hover:text-blue-600 transition-colors">Главная</Link>
                <Link href="/dashboard/settings" className="hover:text-blue-600 transition-colors">Настройки</Link>
            </aside>
            <main className="flex flex-1 flex-col bg-white p-8">{children}</main>
        </div>
    );
}
