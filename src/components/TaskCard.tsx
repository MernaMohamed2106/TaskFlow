'use client';

import Link from 'next/link';
import { Task, TaskStatus } from '@/types/Task';
import { useAppDispatch } from '@/store/Hooks';
import { deleteTask, moveTask } from '@/store/TaskSlice';
import { Trash2, Calendar, ArrowLeft, ArrowRight, Eye } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const dispatch = useAppDispatch();

  const priorityColors = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-amber-100 text-amber-700',
    low: 'bg-emerald-100 text-emerald-700',
  };

  const priorityLabels = {
    high: 'عالية',
    medium: 'متوسطة',
    low: 'منخفضة',
  };

  function handleMove(newStatus: TaskStatus) {
    dispatch(moveTask({ id: task.id, status: newStatus }));
  }

  function handleDelete() {
    dispatch(deleteTask(task.id));
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${priorityColors[task.priority]}`}>
          {priorityLabels[task.priority]}
        </span>

        <div className="flex items-center gap-2">
          <Link
            href={`/tasks/${task.id}`}
            className="text-slate-400 hover:text-blue-600 transition"
            title="عرض التفاصيل"
          >
            <Eye size={16} />
          </Link>
          <button
            onClick={handleDelete}
            className="text-slate-400 hover:text-red-600 transition cursor-pointer"
            title="حذف المهمة"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="font-bold text-slate-800 mb-1">{task.title}</h3>
      <p className="text-sm text-slate-600 line-clamp-2 mb-3">{task.description}</p>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
        <div className="flex items-center gap-1">
          <Calendar size={14} />
          <span>{task.dueDate}</span>
        </div>

        <div className="flex gap-1">
          {task.status !== 'todo' && (
            <button
              onClick={() => handleMove(task.status === 'done' ? 'in-progress' : 'todo')}
              className="p-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-700 cursor-pointer"
              title="رجوع للخطوة السابقة"
            >
              <ArrowRight size={14} />
            </button>
          )}
          {task.status !== 'done' && (
            <button
              onClick={() => handleMove(task.status === 'todo' ? 'in-progress' : 'done')}
              className="p-1 bg-blue-50 hover:bg-blue-100 rounded text-blue-700 cursor-pointer"
              title="نقل للخطوة التالية"
            >
              <ArrowLeft size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
