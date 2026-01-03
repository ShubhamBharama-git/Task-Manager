import { useState } from "react";

const App = () => {

  const [tasks, setTasks] = useState([]);
  const [inpTask, setInpTask] = useState("");

  const eventHandler = (elem) => {
    elem.preventDefault();

    let copyTask = [...tasks]; // (mutation) spread helps to create new array and add older array and continue
    copyTask.push({ id: Date.now(), inpTask, completed: false });
    setTasks(copyTask);
    setInpTask("");
  };

  // const deleteTask = (e) => {

  //   let x = tasks.find(task => task.id === e)
  //   let deleted = tasks.splice(x, 1);

  //   console.log("deleted : ",deleted);
  //   console.log("all tasks : ",tasks);
  //   setTasks([...tasks]); // after deleting remaining task here
  // }


  const deleteTask = (deletechiId) => {
    setTasks(prev => prev.filter(task => task.id !== deletechiId));
    // prev returns all the task indivisually then prev.filter (not skips deletedId with similar in tasks array)
  }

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
                  <div className="">
                    <input
                      type="checkbox"
                      checked={element.completed} // intial false
                      onChange={() => {
                        const updatedTask = tasks.map((task, i) => {
                          if (task.id === element.id) {
                            return { ...task, completed: !task.completed } // old array to new array , 
                          }
                          return task;
                        })
                        setTasks(updatedTask);
                      }}
                    />
                  </div>

                  <span className="text-gray-800 font-medium underline">
                    {element.inpTask}
                  </span>

                </div>

                <button
                  className="text-red-400 hover:text-red-600 active:scale-90 text-sm"
                  onClick={() => deleteTask(element.id)}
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
                        const updatedTask = tasks.map((task, i) => {
                          if (task.id === element.id) {

                            return { ...task, completed: !task.completed } // old array to new array , 
                          }
                          return task;
                        })
                        setTasks(updatedTask);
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
                    deleteTask(element.id);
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