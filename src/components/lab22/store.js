import { configureStore } from "@reduxjs/toolkit";
import userslice from "../lab23/userSlice";

const store = configureStore({
  reducer: {
    users: userslice,
  },
});

export { store };