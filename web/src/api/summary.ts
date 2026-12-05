import { api } from "./client";

export async function taskTitle(taskId: number): Promise<string> {
  const res = await api.get(`/tasks/${taskId}/summary`);
  return res.data.title;
}
