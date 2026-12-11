import type { Metadata } from 'next';
import './globals.css';
import ReduxProvider from '@/store/ReduxProvider';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'TaskFlow Pro | إدارة المهام والمشاريع',
  description: 'تطبيق لإدارة المهام مبني باستخدام Next.js, TypeScript, Redux Toolkit',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        <ReduxProvider>
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        </ReduxProvider>
      </body>
    </html>
  );
}
