# Redux ToDo Application

A simple ToDo application built with React and Redux for state management.

## Features

- ✅ Add new tasks with descriptions
- ✅ Mark tasks as done/not done
- ✅ Edit task descriptions
- ✅ Delete tasks
- ✅ Filter tasks by status (all, done, not done)
- ✅ Clean and simple UI

## Project Structure

```
src/
├── components/
│   ├── AddTask.js      # Form to add new tasks
│   ├── Task.js         # Individual task component
│   ├── ListTask.js     # Container for all tasks
│   └── Filter.js       # Filter controls
├── redux/
│   ├── actions.js      # Redux action creators
│   ├── reducer.js      # Redux reducer
│   └── store.js        # Redux store configuration
├── App.js              # Main app component
└── index.js            # Entry point
```

## How It Works

### Redux State Management

The app uses Redux to manage global state with:

1. **State Structure**:

   ```javascript
   {
     tasks: [
       { id: 1, description: "Learn Redux", isDone: false },
       { id: 2, description: "Build ToDo app", isDone: true }
     ],
     filter: "all" // or "done" or "not-done"
   }
   ```

2. **Actions**:

   - `ADD_TASK`: Add a new task
   - `TOGGLE_TASK`: Toggle task completion
   - `DELETE_TASK`: Remove a task
   - `EDIT_TASK`: Update task description
   - `SET_FILTER`: Change task filter

3. **Components**:
   - **AddTask**: Form for adding new tasks
   - **Task**: Individual task with edit/delete controls
   - **ListTask**: Displays filtered list of tasks
   - **Filter**: Radio buttons for filtering

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Add a task**: Type in the input field and click "Add Task"
2. **Mark complete**: Check the checkbox next to a task
3. **Edit a task**: Click "Edit", modify the text, then click "Save"
4. **Delete a task**: Click the "Delete" button
5. **Filter tasks**: Use the radio buttons to show all, done, or not-done tasks

## Technologies Used

- React 18
- Redux
- React-Redux
- CSS for styling
