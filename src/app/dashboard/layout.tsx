'use client';

import { type ReactNode, useState } from "react";
import Link from 'next/link';

interface DashboardLayoutProps {
    children: ReactNode,
}

export default function DashboardLayout({ children }: Readonly<DashboardLayoutProps>) {
    const [text, setText] = useState('');

    return (
        <div className="flex flex-row min-h-[calc(100vh-2rem)] m-4 border-4 border-blue-500 rounded-xl overflow-hidden">
            <aside className="flex flex-col w-64 p-6 border-r bg-blue-50">
                <div className="mb-8 text-xs font-bold text-blue-500 uppercase tracking-widest font-sans">
                    Dashboard Layout
                </div>
                <nav className="flex flex-col gap-4 text-black">
                    <span className="font-bold text-sm text-zinc-400">Навигация</span>
                    <Link href="/dashboard" className="hover:text-blue-600 transition-colors">Главная</Link>
                    <Link href="/dashboard/settings" className="hover:text-blue-600 transition-colors">Настройки</Link>
                </nav>
                <div className="mt-auto pt-6 border-t border-blue-200">
                    <label className="block text-[10px] font-bold text-blue-400 uppercase mb-2">
                        Persistent State (Layout)
                    </label>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Text is saving..."
                        className="w-full p-2 text-sm border border-blue-200 rounded bg-white text-black focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </aside>
            <main className="flex flex-1 flex-col bg-white p-8">{children}</main>
        </div>
    );
}
