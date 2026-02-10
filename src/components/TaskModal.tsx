import { useEffect, useState } from "react";
import type { Priority, Status, Task } from "../types";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  initial?: Task | null;
};

export default function TaskModal({ open, onClose, onSave, initial }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("medium");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description ?? "");
      setStatus(initial.status);
      setPriority(initial.priority);
    } else {
      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("medium");
    }
  }, [initial, open]);

  if (!open) return null;

  const isEdit = !!initial;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(520px, 100%)",
          background: "white",
          borderRadius: 16,
          padding: 16,
          border: "1px solid #ddd",
        }}
      >
        <h2 style={{ marginTop: 0 }}>{isEdit ? "Edit Task" : "Add Task"}</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />

          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc", flex: 1 }}
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc", flex: 1 }}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 6 }}>
            <button onClick={onClose} style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ccc" }}>
              Cancel
            </button>
            <button
              onClick={() => {
                if (!title.trim()) return;

                const task: Task = initial
                  ? { ...initial, title: title.trim(), description: description.trim(), status, priority }
                  : {
                      id: crypto.randomUUID(),
                      title: title.trim(),
                      description: description.trim(),
                      status,
                      priority,
                      createdAt: Date.now(),
                    };

                onSave(task);
                onClose();
              }}
              style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ccc", cursor: "pointer" }}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
