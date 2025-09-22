import React from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import counterSlice from "./counterSlice";
const App = () => {
  let counter = useSelector((state) => state.value);
  let dispatch = useDispatch();
  let { increase, decrease } = counterSlice.actions;
  return (
    <div>
      <h1>Counter value is:{counter}</h1>
      <button
        onClick={() => {
          dispatch(increase());
        }}
      >
        increase
      </button>
      <button
        onClick={() => {
          dispatch(decrease());
        }}
      >
        decrease
      </button>
    </div>
  );
};

export default App;
