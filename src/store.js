import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./slices/userSlice";
import taskSlice from "./slices/taskSlice";

const store = configureStore({
  reducer: {
    users: userSlice.reducer,
    tasks: taskSlice.reducer,
    // task: require("./slices/taskSlice").default,
    // user: require("./slices/userSlice").default,
  },
});
export default store;