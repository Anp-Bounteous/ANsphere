import React, { useState } from "react";
import Column from "@/app/components/Column";
import SettingsModal from "@/app/components/SettingsModal";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

export default function Board() {
  const columns = useSelector((state: RootState) => state.task.columns);
  const tasks = useSelector((state: RootState) => state.task.tasks);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Calculate progress for each column
  const getColumnProgress = (status: string) => {
    const colTasks = tasks.filter((t) => t.status === status);
    if (colTasks.length === 0) return 0;
    const doneTasks = colTasks.filter((t) => t.status === "Done").length;
    return Math.round((doneTasks / colTasks.length) * 100);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">ANsphere</h1>
          <button
            onClick={() => setSettingsOpen(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700 transition"
          >
            Settings
          </button>
        </div>

        {/* Columns */}
        <div className="flex gap-6 flex-wrap">
          {columns.map((col) => (
            <div key={col}>
              <div className="flex justify-between mb-2">
                <h2 className="text-xl font-bold text-white drop-shadow-md">{col}</h2>
                <span className="text-white font-semibold">
                  {getColumnProgress(col)}%
                </span>
              </div>
              <Column
                title={col}
                tasks={tasks.filter((t) => t.status === col)}
              />
            </div>
          ))}
        </div>

        {/* Settings Modal */}
        <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </div>
    </DndProvider>
  );
}













