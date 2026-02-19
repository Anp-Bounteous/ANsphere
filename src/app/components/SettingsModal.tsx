import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, addColumn, Task } from "@/features/tasks/taskSlice";
import { v4 as uuidv4 } from "uuid";
import { RootState } from "@/app/store";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.task.columns);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [assignee, setAssignee] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("P1");
  const [newColumn, setNewColumn] = useState("");

  if (!isOpen) return null;

  const handleAddTask = () => {
    if (!taskTitle || columns.length === 0) return; // prevent adding task without column
    const task: Task = {
      id: uuidv4(),
      title: taskTitle,
      description: taskDesc,
      assignee,
      deadline,
      priority,
      status: columns[0], // default task goes to first column
    };
    dispatch(addTask(task));
    clearFields();
  };

  const handleAddColumn = () => {
    if (!newColumn) return;
    dispatch(addColumn(newColumn));
    setNewColumn("");
  };

  const clearFields = () => {
    setTaskTitle("");
    setTaskDesc("");
    setAssignee("");
    setDeadline("");
    setPriority("P1");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-20 z-50">
      <div className="bg-white rounded-lg shadow-xl w-96 p-6 flex flex-col gap-4 text-gray-800">
        <h2 className="text-2xl font-bold mb-2">Settings</h2>

        {/* New Task */}
        <input
          type="text"
          placeholder="Task Title"
          className="border p-2 rounded"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          className="border p-2 rounded"
          value={taskDesc}
          onChange={(e) => setTaskDesc(e.target.value)}
        />
        <input
          type="text"
          placeholder="Assignee"
          className="border p-2 rounded"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="P1">P1 - High</option>
          <option value="P2">P2 - Medium</option>
          <option value="P3">P3 - Low</option>
        </select>
        <button
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
          onClick={handleAddTask}
        >
          Save Task
        </button>

        <hr className="my-2" />

        {/* Add Column */}
        <input
          type="text"
          placeholder="New Column Name"
          className="border p-2 rounded"
          value={newColumn}
          onChange={(e) => setNewColumn(e.target.value)}
        />
        <button
          className="bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
          onClick={handleAddColumn}
        >
          Add Column
        </button>

        <button
          className="bg-red-600 text-white p-2 rounded hover:bg-red-700 transition mt-2"
          onClick={() => {
            clearFields();
            onClose();
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}





