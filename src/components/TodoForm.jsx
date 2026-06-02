import { useState } from "react";
import { Error } from "./common/Error";
import { DeleteTask } from "./DeleteTask";
import { UpdateTask } from "./UpdateTask";

export const TodoForm = () => {
  const [input, setInput] = useState("");
  const [task, setTask] = useState([]);
  const [error, setError] = useState("");

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [editError, setEditError] = useState("");

  const handleForm = (e) => {
    e.preventDefault();

    if (input.trim() === "") {
      setError("Task cannot be empty");
      return;
    }

    setError("");
    setTask((prev) => [...prev, input]);
    setInput("");
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditValue(task[index]);
  };

  const handleSave = () => {
    if (editValue.trim() === "") {
        setEditError("Please enter a valid task");
      return;
    }

    setTask((prev) =>
      prev.map((t, i) => (i === editIndex ? editValue : t))
    );

    setEditIndex(null);
    setEditValue("");
  };

  return (
    <div className="input-container">
      <form className="todo-form" onSubmit={handleForm}>
        Enter your task :
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {error && <Error message={error} />}

        <div className="form-btn">
          <button type="submit">Add Task</button>
        </div>

        {task.map((s, index) => (
          <div key={index}>
            {editIndex === index ? (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />

                {editError && <Error message={editError} />}

                <button type="button" onClick={handleSave}>
                  Save
                </button>
              </>
            ) : (
              <>
                <p>{s}</p>

                <DeleteTask
                  taskId={index}
                  task={task}
                  setTask={setTask}
                />

                <UpdateTask
                  taskId={index}
                  handleEdit={handleEdit}
                />
              </>
            )}
          </div>
        ))}
      </form>
    </div>
  );
};