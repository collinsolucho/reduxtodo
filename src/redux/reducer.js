// Import action types
import {
  ADD_TASK,
  TOGGLE_TASK,
  DELETE_TASK,
  EDIT_TASK,
  SET_FILTER,
} from "./actions";

// Initial state of our application
const initialState = {
  tasks: [], // Array to store all tasks
  filter: "all", // Current filter: 'all', 'done', 'not-done'
};

// Reducer function - This is a pure function that takes current state and action, returns new state
const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    // Add new task to the tasks array
    case ADD_TASK:
      return {
        ...state, // Spread operator to copy existing state
        tasks: [...state.tasks, action.payload], // Add new task to existing tasks
      };

    // Toggle the isDone status of a specific task
    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, isDone: !task.isDone } // Toggle isDone for matching task
            : task
        ),
      };

    // Delete a task by filtering it out
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    // Edit a task's description
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.newDescription }
            : task
        ),
      };

    // Set the current filter
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    // Default case - return current state if action type is not recognized
    default:
      return state;
  }
};

export default todoReducer;
