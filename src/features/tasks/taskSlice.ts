// src/features/tasks/taskSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  deadline: string;
  priority: string;
  status: string;
}

interface TaskState {
  tasks: Task[];
  columns: string[];
}

const initialState: TaskState = {
  columns: ["To Do", "In Progress", "Done"],
  tasks: [
    { id: uuidv4(), title: "Task 1", description: "Demo task", assignee: "John", deadline: "2026-02-25", priority: "P1", status: "To Do" },
  ],
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },
    addColumn: (state, action: PayloadAction<string>) => {
      state.columns.push(action.payload);
    },
    updateTaskStatus: (state, action: PayloadAction<{id: string, status: string}>) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) task.status = action.payload.status;
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTask, addColumn, updateTaskStatus, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;


