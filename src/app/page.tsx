'use client';

import Link from 'next/link';
import { useAppSelector } from '@/store/Hooks';
import { CheckCircle2, Clock, ListTodo, ArrowLeft } from 'lucide-react';

export default function HomePage() {
  const { tasks } = useAppSelector((state) => state.tasks);

  const totalTasks = tasks.length;
  const todoCount = tasks.filter((item) => item.status === 'todo').length;
  const inProgressCount = tasks.filter((item) => item.status === 'in-progress').length;
  const doneCount = tasks.filter((item) => item.status === 'done').length;

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">
            مرحباً بك في TaskFlow Pro
          </h1>
          <p className="text-slate-600">
            تابع تقدم مشاريعك ونظّم مهامك اليومية بكل سهولة واحترافية.
          </p>
        </div>

        <Link
          href="/board"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition"
        >
          <span>الذهاب للوحة المهام</span>
          <ArrowLeft size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 mb-1">إجمالي المهام</p>
          <p className="text-3xl font-bold text-slate-800">{totalTasks}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">قيد الانتظار</p>
            <p className="text-3xl font-bold text-amber-600">{todoCount}</p>
          </div>
          <ListTodo className="text-amber-500" size={32} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">جاري التنفيذ</p>
            <p className="text-3xl font-bold text-blue-600">{inProgressCount}</p>
          </div>
          <Clock className="text-blue-500" size={32} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 mb-1">مكتملة</p>
            <p className="text-3xl font-bold text-emerald-600">{doneCount}</p>
          </div>
          <CheckCircle2 className="text-emerald-500" size={32} />
        </div>
      </div>
    </div>
  );
}
