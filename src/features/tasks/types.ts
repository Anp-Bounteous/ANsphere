export type Status = string; // dynamic column names

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority?: "P1" | "P2" | "P3";
  assignee?: string;
  deadline?: string; // ISO date string
}


