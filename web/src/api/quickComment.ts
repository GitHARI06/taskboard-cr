import { api } from "./client";

// Post a one-line comment from the board without opening the task.
export async function quickComment(taskId: number, body: string) {
  const res = await api.post(`/tasks/${taskId}/comments`, { body });
  return res.data;
}
