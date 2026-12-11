'use client';

import { useAppDispatch, useAppSelector } from '@/store/Hooks';
import { setPriorityFilter, setSearchQuery } from '@/store/TaskSlice';
import { TaskPriority } from '@/types/Task';
import { Search, Plus } from 'lucide-react';

interface FilterBarProps {
  onOpenModal: () => void;
}

export default function FilterBar({ onOpenModal }: FilterBarProps) {
  const dispatch = useAppDispatch();
  const { searchQuery, priorityFilter } = useAppSelector((state) => state.tasks);

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    dispatch(setSearchQuery(e.target.value));
  }

  function handlePriorityChange(e: React.ChangeEvent<HTMLSelectElement>) {
    dispatch(setPriorityFilter(e.target.value as TaskPriority | 'all'));
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto flex-1">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute right-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="ابحث عن مهمة..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pr-10 pl-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 text-slate-800"
          />
        </div>

        <select
          value={priorityFilter}
          onChange={handlePriorityChange}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 text-slate-800 bg-white"
        >
          <option value="all">كل الأولويات</option>
          <option value="high">أولوية عالية</option>
          <option value="medium">أولوية متوسطة</option>
          <option value="low">أولوية منخفضة</option>
        </select>
      </div>

      <button
        onClick={onOpenModal}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition cursor-pointer"
      >
        <Plus size={18} />
        <span>مهمة جديدة</span>
      </button>
    </div>
  );
}
