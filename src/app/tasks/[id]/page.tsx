'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/Hooks';
import { updateTask, deleteTask } from '@/store/TaskSlice';
import { TaskPriority, TaskStatus } from '@/types/Task';
import { ArrowRight, Save, Trash2 } from 'lucide-react';

export default function TaskDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const taskId = params.id as string;
  const task = useAppSelector((state) =>
    state.tasks.tasks.find((item) => item.id === taskId)
  );

  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium');
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? 'todo');
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '');

  if (!task) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-slate-600 mb-4">المهمة غير موجودة أو تم حذفها.</p>
        <button
          onClick={() => router.push('/board')}
          className="text-blue-600 hover:underline font-medium cursor-pointer"
        >
          العودة للوحة المهام
        </button>
      </div>
    );
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch(
      updateTask({
        id: taskId,
        title,
        description,
        priority,
        status,
        dueDate,
      })
    );
    router.push('/board');
  }

  function handleDelete() {
    dispatch(deleteTask(taskId));
    router.push('/board');
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowRight size={18} />
          <span>رجوع</span>
        </button>

        <button
          onClick={handleDelete}
          className="flex items-center gap-1.5 text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer"
        >
          <Trash2 size={16} />
          <span>حذف المهمة</span>
        </button>
      </div>

      <h1 className="text-xl font-bold text-slate-800 mb-6">تعديل تفاصيل المهمة</h1>

      <form onSubmit={handleSave} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">العنوان</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">الوصف</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">الأولوية</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
            >
              <option value="low">منخفضة</option>
              <option value="medium">متوسطة</option>
              <option value="high">عالية</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">الحالة</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
            >
              <option value="todo">قيد الانتظار</option>
              <option value="in-progress">جاري التنفيذ</option>
              <option value="done">مكتملة</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">تاريخ التسليم</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-medium transition cursor-pointer"
          >
            <Save size={18} />
            <span>حفظ التعديلات</span>
          </button>
        </div>
      </form>
    </div>
  );
}
