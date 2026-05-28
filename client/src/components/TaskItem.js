function TaskItem({ task }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h3>{task.title}</h3>

      <p style={{ color: "gray" }}>{task.description}</p>

      <span
        style={{
          background:
            task.status === "completed" ? "#22c55e" : "#f59e0b",
          color: "white",
          padding: "5px 12px",
          borderRadius: "20px",
          fontSize: "14px",
        }}
      >
        {task.status}
      </span>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button>Edit</button>
        <button>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;