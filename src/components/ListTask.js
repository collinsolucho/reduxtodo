import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

// ListTask component - Displays filtered list of tasks
const ListTask = () => {
  // useSelector hook allows us to extract data from the Redux store
  const { tasks, filter } = useSelector((state) => ({
    tasks: state.tasks,
    filter: state.filter,
  }));

  // Filter tasks based on current filter selection
  const filteredTasks = tasks.filter((task) => {
    switch (filter) {
      case "done":
        return task.isDone;
      case "not-done":
        return !task.isDone;
      default:
        return true; // 'all' shows all tasks
    }
  });

  return (
    <div>
      <h2>Tasks ({filteredTasks.length})</h2>

      {/* Show message if no tasks */}
      {filteredTasks.length === 0 ? (
        <p style={{ color: "#666", fontStyle: "italic" }}>
          {tasks.length === 0
            ? "No tasks yet. Add your first task above!"
            : "No tasks match the current filter."}
        </p>
      ) : (
        /* Map through filtered tasks and render Task component for each */
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
};

export default ListTask;
