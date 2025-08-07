import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filter from "./components/Filter";

// Main App component - Root component that brings everything together
const App = () => {
  return (
    // Provider makes the Redux store available to all child components
    <Provider store={store}>
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#333",
            marginBottom: "30px",
          }}
        >
          Redux ToDo Application
        </h1>

        {/* Add new tasks */}
        <AddTask />

        {/* Filter tasks */}
        <Filter />

        {/* Display tasks */}
        <ListTask />
      </div>
    </Provider>
  );
};

export default App;
