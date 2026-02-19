import { addTask } from "@/features/tasks/taskSlice";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

const AddTask: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!title.trim()) return;
    // Create a full Task object with defaults
    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      assignee: "Unassigned",
      deadline: new Date().toISOString().slice(0, 10),
      priority: "P3",
      status: "To Do",
    };
    dispatch(addTask(newTask));
    setTitle("");
    setDescription("");
  };

  return (
    <div className="flex gap-2 mb-6 justify-center">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="p-2 rounded-md border"
      />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="p-2 rounded-md border"
      />
      <button
        onClick={handleAdd}
        className="bg-pastelBlue px-4 rounded-md text-red-500 font-bold hover:bg-pastelBlue/80 transition"
      >
        Add
      </button>
    </div>
  );
};

export default React.memo(AddTask);




