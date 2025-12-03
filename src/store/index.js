import { configureStore } from "@reduxjs/toolkit";
import categoriesReducer from "./categoriesSlice";

export const store = configureStore({
    reducer: {
        categories: categoriesReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types
                ignoredActions: ["persist/PERSIST"],
            },
        }),
});
