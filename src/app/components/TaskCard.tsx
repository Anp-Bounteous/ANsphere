import React from "react";
import { useDrag } from "react-dnd";
import { Task, updateTaskStatus, deleteTask } from "@/features/tasks/taskSlice";
import { useDispatch } from "react-redux";

interface TaskCardProps { task: Task }

export default function TaskCard({ task }: TaskCardProps) {
  const dispatch = useDispatch();

  const [, drag] = useDrag({
    type: "TASK",
    item: { id: task.id, updateTaskStatus: (id: string, status: string) => dispatch(updateTaskStatus({id, status})) },
  });

  const priorityColors: Record<string, string> = {
    P1: "bg-red-400 text-white",
    P2: "bg-yellow-400 text-black",
    P3: "bg-green-400 text-white",
  };

  return (
    <div
      ref={node => { if (node) drag(node); }}
      className={`p-3 rounded shadow-sm ${priorityColors[task.priority] || "bg-gray-300 text-black"}`}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">{task.title}</h3>
        <button onClick={() => dispatch(deleteTask(task.id))} className="text-white font-bold">&times;</button>
      </div>
      <p className="text-sm mt-1">{task.description}</p>
      <p className="text-xs mt-1">Assignee: {task.assignee}</p>
      <p className="text-xs">Deadline: {task.deadline}</p>
      <p className="text-xs mt-1 font-medium">Priority: {task.priority}</p>
    </div>
  );
}






