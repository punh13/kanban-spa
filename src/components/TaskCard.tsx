import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import type { Task } from "../types";


export default function TaskCard({
  task,
  onEdit,
  onDelete,
}: {
  task: Task;
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: 12,
    borderRadius: 12,
    border: "1px solid #ddd",
    background: "white",
    opacity: isDragging ? 0.6 : 1,
  };

  const badge =
    task.priority === "high"
      ? "🔥 High"
      : task.priority === "medium"
      ? "⚡ Medium"
      : "🌿 Low";

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <strong style={{ fontSize: 14 }}>{task.title}</strong>
        <span style={{ fontSize: 12 }}>{badge}</span>
      </div>

      {task.description ? (
        <p style={{ margin: "8px 0 0", fontSize: 13, color: "#444" }}>
          {task.description}
        </p>
      ) : null}

      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => onEdit(task)} style={{ padding: "6px 10px", borderRadius: 10, border: "1px solid #ccc" }}>
          Edit
        </button>
        <button onClick={() => onDelete(task.id)} style={{ padding: "6px 10px", borderRadius: 10, border: "1px solid #ccc" }}>
          Delete
        </button>
      </div>
    </div>
  );
}
