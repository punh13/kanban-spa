type Props = {
  search: string;
  setSearch: (v: string) => void;
  priority: string;
  setPriority: (v: string) => void;
  onAdd: () => void;
};

export default function Toolbar({
  search,
  setSearch,
  priority,
  setPriority,
  onAdd,
}: Props) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
      <input
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 10, flex: 1, borderRadius: 10, border: "1px solid #ccc" }}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
      >
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <button
        onClick={onAdd}
        style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ccc", cursor: "pointer" }}
      >
        + Add
      </button>
    </div>
  );
}
