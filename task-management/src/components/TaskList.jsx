import { Link } from "react-router-dom";
import "../App.css";

function TaskList() {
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

  return (
    <div>
      <h1>📋 Task List</h1>
      <table className="task-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>
                <Link to={`/task/${task.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;
