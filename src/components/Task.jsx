import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import taskSlice from "../slices/taskSlice";

const Task = () => {
  let tasks = useSelector((state) => state.tasks);
  let [taskName, setTaskName] = useState("");
  let { addTasks, removeTasks } = taskSlice.actions;
  let dispatch = useDispatch();

  return (
    <div>
      <h3>مدیریت وظیقه:</h3>
      <input
        type="text"
        placeholder="افزودن وظیقه"
        value={taskName}
        onChange={(e) => {
          setTaskName(e.target.value);
        }}
      />
      <button
        onClick={() => {
          dispatch(addTasks(taskName));
          setTaskName("");
        }}
      >
        افزودن وظیقه
      </button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.name}{" "}
            <button
              onClick={() => {
                dispatch(removeTasks(task.id));
              }}
            >
              حذف
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task;
