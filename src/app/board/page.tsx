'use client';

import { useState } from 'react';
import { useAppSelector } from '@/store/Hooks';
import FilterBar from '@/components/FilterBar';
import TaskCard from '@/components/TaskCard';
import TaskModal from '@/components/TaskModal';
import { TaskStatus } from '@/types/Task';

export default function BoardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { tasks, searchQuery, priorityFilter } = useAppSelector((state) => state.tasks);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority =
      priorityFilter === 'all' || task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const columns: { title: string; status: TaskStatus; color: string }[] = [
    { title: 'قيد الانتظار (To Do)', status: 'todo', color: 'border-amber-400' },
    { title: 'جاري التنفيذ (In Progress)', status: 'in-progress', color: 'border-blue-500' },
    { title: 'مكتملة (Done)', status: 'done', color: 'border-emerald-500' },
  ];

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">لوحة المهام (Kanban Board)</h1>

      <FilterBar onOpenModal={handleOpenModal} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => {
          const columnTasks = filteredTasks.filter((task) => task.status === col.status);

          return (
            <div
              key={col.status}
              className={`bg-slate-100/80 p-4 rounded-2xl border-t-4 ${col.color} min-h-[400px]`}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-slate-700">{col.title}</h2>
                <span className="bg-white text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                  {columnTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {columnTasks.length > 0 ? (
                  columnTasks.map((task) => <TaskCard key={task.id} task={task} />)
                ) : (
                  <p className="text-center text-sm text-slate-400 py-8">
                    لا توجد مهام في هذا القسم
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <TaskModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
