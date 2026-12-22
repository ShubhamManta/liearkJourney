import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";
import blogsReducer from "./features/myFunction";
import dashboardReducer from "./features/dashboardSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    blogs: blogsReducer,
    dashboard: dashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;