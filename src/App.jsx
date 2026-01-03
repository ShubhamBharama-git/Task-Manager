import { useReducer, useState } from "react";

const App = () => {

  // const [tasks, setTasks] = useState([]);
  const [inpTask, setInpTask] = useState("");

  const [tasks, dispatch] = useReducer(taskReducer, []);

  function taskReducer(tasks, action) {
    if (action.type == "Add") {
      return [
        ...tasks,
        {
          id: Date.now(),
          inpTask,
          completed: false
        }
      ]
    }
    else if (action.type === "Delete") {
      return tasks.filter(t => t.id !== action.id);
    }
    else if (action.type === "ToggleTask") {
      return tasks.map((task) => {
        if (task.id === action.id) {
          return { ...task, completed: !task.completed }
        }
        return task;
      })
    }
  }

  const eventHandler = (elem) => {
    elem.preventDefault();
    setInpTask("");
  };


  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Task Manager
      </h1>

      {/* Form */}
      <form
        onSubmit={(e) => eventHandler(e)}
        className="flex gap-3 bg-white p-4 rounded-xl shadow-md w-full max-w-md"
      >
        <input
          type="text"
          placeholder="Enter a task..."
          value={inpTask}
          onChange={(e) => setInpTask(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          onClick={() => { dispatch({ type: "Add" }) }}
        >
          Add
        </button>
      </form>

      {/* Task List */}
      <div className="w-full max-w-md mt-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Pending tasks
        </h2>

        {tasks
          .filter(task => task.completed === false) // filter returns the new array who has completed-false
          .map((element, idx) => {
            return (
              <div
                key={idx}
                className="flex items-center justify-between bg-white p-3 mb-3 rounded-lg shadow-sm border"
              >
                <div className="flex items-center gap-3">
                  <div>
                    <input
                      type="checkbox"
                      checked={element.completed} // intial false
                      onChange={() => {
                        dispatch({ type: "ToggleTask", id: element.id })
                      }}
                    />
                  </div>

                  <span className="text-gray-800 font-medium underline">
                    {element.inpTask}
                  </span>

                </div>

                <button
                  className="text-red-400 hover:text-red-600 active:scale-90 text-sm"
                  onClick={() => { dispatch({ type: "Delete", id: element.id }) }}
                >
                  Delete
                </button>
              </div>
            );
          })}
      </div>
      {/* completed task */}
      <div className="w-full max-w-md mt-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Completed :-
        </h2>
        {tasks
          .filter(task => task.completed === true)
          .map((element, idx) => {
            return (
              <div
                key={idx}
                className="flex items-center justify-between bg-white p-3 mb-3 rounded-lg shadow-sm border"
              >
                <div className="flex items-center gap-3">
                  <div className="">
                    <input
                      type="checkbox"
                      checked={element.completed}
                      onChange={() => {
                        dispatch({ type: "ToggleTask", id: element.id })
                      }}
                    />
                  </div>
                  <span
                    className="text-gray-800 font-medium line-through opacity-60 checked">
                    {element.inpTask}
                  </span>

                </div>

                <button
                  className="text-red-400 hover:text-red-600 active:scale-90 text-sm"
                  onClick={() => {
                    dispatch({ type: "Delete", id: element.id })
                  }}
                >
                  Delete
                </button>
              </div>
            )
          })}
      </div>

    </div>
  );
};

export default App;