import { createSlice } from "@reduxjs/toolkit";

let taskSlice = createSlice({
  name: "tasks",
  initialState: [],
  // user: null,
  // isLoggedIn: false,
  reducers: {
    addTasks: (state, action) => {
      state.push({ id: Date.now(), name: action.payload });
    },
    removeTasks: (state, action) => {
     return state.filter((task) => task.id !== action.payload);
    },
  },
});
// export const { addTasks, removeTasks } = taskSlice.actions;
// export default taskSlice.reducer;

export default taskSlice;