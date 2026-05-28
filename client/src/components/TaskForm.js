function TaskForm() {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        marginBottom: "30px",
      }}
    >
      <h2>Add New Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "15px",
          borderRadius: "10px",
          border: "1px solid #ccc",
        }}
      />

      <textarea
        placeholder="Description"
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "15px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          height: "100px",
        }}
      />

      <button
        style={{
          marginTop: "20px",
          background: "black",
          color: "white",
          padding: "12px 20px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Save Task
      </button>
    </div>
  );
}

export default TaskForm;