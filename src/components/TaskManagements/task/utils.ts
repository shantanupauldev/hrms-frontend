export const isTaskOverdue = (task: any) => {
  return (
    new Date(task.dueDate).getTime() < Date.now() &&
    task.status !== "COMPLETED"
  );
};

export const getSubtaskStats = (subtasks: any[] = []) => {
  const total = subtasks.length;
  const done = subtasks.filter((s) => s.completed).length;
  const percent = total ? (done / total) * 100 : 0;

  return { total, done, percent };
};