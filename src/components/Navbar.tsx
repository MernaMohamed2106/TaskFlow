'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Kanban } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-400">
          TaskFlow Pro
        </Link>

        <div className="flex gap-4">
          <Link
            href="/"
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              pathname === '/' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard size={18} />
            <span>الرئيسية</span>
          </Link>

          <Link
            href="/board"
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              pathname === '/board' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Kanban size={18} />
            <span>لوحة المهام</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
