import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, TaskPriority, TaskStatus } from '@/types/Task';

interface TaskState {
  tasks: Task[];
  searchQuery: string;
  priorityFilter: TaskPriority | 'all';
}

const initialState: TaskState = {
  tasks: [
    {
      id: '1',
      title: 'مهمه1',
      description: 'إعداد مهمه 1',
      status: 'done',
      priority: 'high',
      dueDate: '2026-12-15',
    },
    {
      id: '2',
      title: 'مهمه2',
      description: 'إعداد مهمه2',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2026-12-18',
    },
    {
      id: '3',
      title: 'مهمه3',
      description: 'اعداد مهمه 3',
      status: 'todo',
      priority: 'medium',
      dueDate: '2026-12-22',
    },
  ],
  searchQuery: '',
  priorityFilter: 'all',
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Omit<Task, 'id'>>) {
      const newTask: Task = {
        ...action.payload,
        id: Date.now().toString(),
      };
      state.tasks.push(newTask);
    },
    updateTask(state, action: PayloadAction<Task>) {
      const index = state.tasks.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.tasks = state.tasks.filter((item) => item.id !== action.payload);
    },
    moveTask(state, action: PayloadAction<{ id: string; status: TaskStatus }>) {
      const task = state.tasks.find((item) => item.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
      }
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<TaskPriority | 'all'>) {
      state.priorityFilter = action.payload;
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  setSearchQuery,
  setPriorityFilter,
} = taskSlice.actions;

export default taskSlice.reducer;
