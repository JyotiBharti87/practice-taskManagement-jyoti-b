import { useParams, Link } from "react-router-dom";
import "../App.css";

function TaskDetail() {
  const { id } = useParams();

  const tasks = [
    {
      id: 1,
      title: "Start your New React App",
      description: "Make new repository and clone it to your computer",
    },
    {
      id: 2,
      title: "Start working on App",
      description: "Create component and start writting code.",
    },
    {
      id: 3,
      title: "Test your code",
      description: "Test your code for bug. Make your App Error free.",
    },
    {
      id: 4,
      title: "Submit your work",
      description: "Push your code and submit work URL.",
    },
  ];

  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return (
      <div>
        <h1>❌Task Not Found</h1>
        <p>This task does not exist.</p>
        <Link to="/">Back to Task List</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{task.title}</h1>
      <p className="task-description">{task.description}</p>
      <Link to="/">Back to Task List</Link>
    </div>
  );
}

export default TaskDetail;
