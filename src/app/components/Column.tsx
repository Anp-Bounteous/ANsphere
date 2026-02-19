import React from "react";
import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";
import { Task } from "@/features/tasks/taskSlice";

interface ColumnProps {
  title: string;
  tasks: Task[];
}

export default function Column({ title, tasks }: ColumnProps) {
  const [, drop] = useDrop({
    accept: "TASK",
    drop: (item: any) => {
      item.updateTaskStatus(item.id, title);
    },
  });

  const colors: Record<string, string> = {
    "To Do": "bg-pastelPink/80",
    "In Progress": "bg-pastelBlue/80",
    Done: "bg-pastelGreen/80",
  };

  return (
    <div
      ref={node => { if (node) drop(node); }}
      className={`p-4 rounded-lg shadow-md w-72 min-h-[200px] ${colors[title] || "bg-gray-300/80"}`}
    >
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}














