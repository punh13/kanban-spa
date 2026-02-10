import { useEffect, useMemo, useState } from "react";
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import type { Task, Status } from "../types";


import { loadTasks, saveTasks } from "../storage";
import { STATUSES } from "../data";
import Column from "./Column";
import Toolbar from "./Toolbar";
import TaskModal from "./TaskModal";

export default function Board() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  useEffect(() => saveTasks(tasks), [tasks]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return tasks.filter((t) => {
      const matchesSearch =
        !s ||
        t.title.toLowerCase().includes(s) ||
        (t.description ?? "").toLowerCase().includes(s);

      const matchesPriority = priority === "all" ? true : t.priority === priority;
      return matchesSearch && matchesPriority;
    });
  }, [tasks, search, priority]);

  function tasksByStatus(status: Status) {
    return filtered
      .filter((t) => t.status === status)
      .sort((a, b) => a.createdAt - b.createdAt);
  }

  function onDelete(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function onSave(task: Task) {
    setTasks((prev) => {
      const exists = prev.some((t) => t.id === task.id);
      return exists ? prev.map((t) => (t.id === task.id ? task : t)) : [...prev, task];
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    // If dropped over a column container, move task to that status
    const isOverColumn = STATUSES.some((s) => s.key === overId);
    if (isOverColumn) {
      setTasks((prev) =>
        prev.map((t) => (t.id === activeId ? { ...t, status: overId as Status } : t))
      );
      return;
    }

    // Otherwise dropped over another task card -> reorder within same column
    setTasks((prev) => {
      const activeTask = prev.find((t) => t.id === activeId);
      const overTask = prev.find((t) => t.id === overId);
      if (!activeTask || !overTask) return prev;

      if (activeTask.status !== overTask.status) {
        // If different columns: move to overTask status (simple behavior)
        return prev.map((t) =>
          t.id === activeId ? { ...t, status: overTask.status } : t
        );
      }

      const sameCol = prev.filter((t) => t.status === activeTask.status);
      const activeIndex = sameCol.findIndex((t) => t.id === activeId);
      const overIndex = sameCol.findIndex((t) => t.id === overId);
      if (activeIndex === -1 || overIndex === -1) return prev;

      const reordered = arrayMove(sameCol, activeIndex, overIndex);

      // merge back into prev keeping other columns order
      const others = prev.filter((t) => t.status !== activeTask.status);
      return [...others, ...reordered];
    });
  }

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginTop: 0 }}>Kanban SPA</h1>

      <Toolbar
        search={search}
        setSearch={setSearch}
        priority={priority}
        setPriority={setPriority}
        onAdd={() => {
          setEditing(null);
          setModalOpen(true);
        }}
      />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", overflowX: "auto" }}>
          {STATUSES.map((s) => (
            <Column
              key={s.key}
              id={s.key}
              title={s.label}
              tasks={tasksByStatus(s.key)}
              onEdit={(t) => {
                setEditing(t);
                setModalOpen(true);
              }}
              onDelete={onDelete}
            />
          ))}
        </div>
      </DndContext>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={onSave}
        initial={editing}
      />
    </div>
  );
}
