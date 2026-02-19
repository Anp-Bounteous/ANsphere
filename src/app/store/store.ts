import { configureStore } from "@reduxjs/toolkit";

import { loadState, saveState } from "./localStorage";

import taskReducer from "@/features/tasks/taskSlice";

const persistedState = loadState();

export const store = configureStore({
  reducer: taskReducer,
  preloadedState: persistedState,
});

store.subscribe(() => {
  saveState(store.getState());
});
