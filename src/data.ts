import type { Status } from "./types";


export const STATUSES: { key: Status; label: string }[] = [
  { key: "todo", label: "To Do" },
  { key: "inprogress", label: "In Progress" },
  { key: "done", label: "Done" },
];
