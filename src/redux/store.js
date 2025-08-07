// Import createStore from redux to create our store
import { createStore } from "redux";
// Import our reducer
import todoReducer from "./reducer";

// Create the Redux store with our reducer
// The store holds the complete state tree of our app
const store = createStore(todoReducer);

// Enable Redux DevTools extension if available
// This allows us to debug our Redux state in the browser
if (window.__REDUX_DEVTOOLS_EXTENSION__) {
  window.store = store; // Make store available in console for debugging
}

export default store;
