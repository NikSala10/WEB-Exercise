import { configureStore } from "@reduxjs/toolkit";
import  DigimonSlice from "./slices/digimonSlice";

export const store = configureStore({
  reducer: {
    digimon: DigimonSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
