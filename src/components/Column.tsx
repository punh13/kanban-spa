import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import type { Task } from "../types";

import TaskCard from "./TaskCard";

export default function Column({
  id,
  title,
  tasks,
  onEdit,
  onDelete,
}: {
  id: string;
  title: string;
  tasks: Task[];
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        minWidth: 280,
        padding: 12,
        borderRadius: 16,
        background: isOver ? "#f0f6ff" : "#f6f6f6",
        border: "1px solid #e5e5e5",
      }}
    >
      <h3 style={{ margin: "6px 0 12px" }}>{title}</h3>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
