import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

// AddTask component - Allows users to add new tasks
const AddTask = () => {
  // Local state for the input field
  const [description, setDescription] = useState("");

  // useDispatch hook gives us access to dispatch actions
  const dispatch = useDispatch();

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh

    // Only add task if description is not empty
    if (description.trim()) {
      dispatch(addTask(description)); // Dispatch addTask action
      setDescription(""); // Clear input field after adding
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description..."
          style={{
            padding: "10px",
            fontSize: "16px",
            width: "300px",
            marginRight: "10px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
