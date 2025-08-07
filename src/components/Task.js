import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask, editTask } from "../redux/actions";

// Task component - Displays individual task with edit/delete functionality
const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false); // Track if we're in edit mode
  const [editText, setEditText] = useState(task.description); // Store edited text
  const dispatch = useDispatch();

  // Handle toggling task completion
  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  // Handle deleting a task
  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  // Handle saving edited task
  const handleSave = () => {
    if (editText.trim()) {
      dispatch(editTask(task.id, editText));
      setIsEditing(false);
    }
  };

  // Handle canceling edit
  const handleCancel = () => {
    setEditText(task.description); // Reset to original text
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px",
        margin: "5px 0",
        backgroundColor: "#f9f9f9",
        borderRadius: "5px",
      }}
    >
      {/* Checkbox for toggling completion */}
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        style={{ marginRight: "10px" }}
      />

      {/* Task description - either in edit mode or display mode */}
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          style={{
            flex: 1,
            padding: "5px",
            marginRight: "10px",
          }}
        />
      ) : (
        <span
          style={{
            flex: 1,
            textDecoration: task.isDone ? "line-through" : "none",
            color: task.isDone ? "#888" : "#000",
          }}
        >
          {task.description}
        </span>
      )}

      {/* Edit/Save/Cancel buttons */}
      {isEditing ? (
        <>
          <button
            onClick={handleSave}
            style={{
              marginRight: "5px",
              padding: "5px 10px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            style={{
              padding: "5px 10px",
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          style={{
            marginRight: "5px",
            padding: "5px 10px",
            backgroundColor: "#2196F3",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Edit
        </button>
      )}

      {/* Delete button */}
      <button
        onClick={handleDelete}
        style={{
          padding: "5px 10px",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default Task;
