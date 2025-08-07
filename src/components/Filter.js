import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/actions";

// Filter component - Allows users to filter tasks by completion status
const Filter = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state) => state.filter);

  // Handle filter change
  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Filter Tasks</h3>
      <div>
        <label style={{ marginRight: "15px" }}>
          <input
            type="radio"
            name="filter"
            value="all"
            checked={currentFilter === "all"}
            onChange={() => handleFilterChange("all")}
          />
          All Tasks
        </label>

        <label style={{ marginRight: "15px" }}>
          <input
            type="radio"
            name="filter"
            value="done"
            checked={currentFilter === "done"}
            onChange={() => handleFilterChange("done")}
          />
          Done Only
        </label>

        <label>
          <input
            type="radio"
            name="filter"
            value="not-done"
            checked={currentFilter === "not-done"}
            onChange={() => handleFilterChange("not-done")}
          />
          Not Done Only
        </label>
      </div>
    </div>
  );
};

export default Filter;
