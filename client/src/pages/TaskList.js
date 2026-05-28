import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

function TaskList() {
  const tasks = [
    {
      title: "Build Backend",
      description: "Complete CRUD APIs",
      status: "pending",
    },
    {
      title: "Frontend UI",
      description: "Design dashboard",
      status: "completed",
    },
  ];

  return (
    <div style={{ background: "#f5f7fb", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <TaskForm />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "20px",
          }}
        >
          {tasks.map((task, index) => (
            <TaskItem key={index} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TaskList;