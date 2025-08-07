// Action Types - These are constants that describe what type of action is being performed
export const ADD_TASK = "ADD_TASK";
export const TOGGLE_TASK = "TOGGLE_TASK";
export const DELETE_TASK = "DELETE_TASK";
export const EDIT_TASK = "EDIT_TASK";
export const SET_FILTER = "SET_FILTER";

// Action Creators - These are functions that create actions
// An action is a plain JavaScript object with a 'type' property

// Add a new task
export const addTask = (description) => ({
  type: ADD_TASK,
  payload: {
    id: Date.now(), // Simple ID generation using timestamp
    description,
    isDone: false,
  },
});

// Toggle task completion status
export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id,
});

// Delete a task
export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id,
});

// Edit a task's description
export const editTask = (id, newDescription) => ({
  type: EDIT_TASK,
  payload: { id, newDescription },
});

// Set filter for tasks (all, done, not done)
export const setFilter = (filter) => ({
  type: SET_FILTER,
  payload: filter,
});
