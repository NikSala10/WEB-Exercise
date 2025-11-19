import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Digimon = {
  id: string;
  name: string;
  image: string
};

type InitialState = {
  digimons: Digimon[];
  favorites: Digimon[];
};

//Estado inicial
const initialState: InitialState = {
  digimons: [],
  favorites: [],
};

export const DigimonSlice = createSlice({
  name: "digimon",
  initialState,
  reducers: {
    setDigimon(state, action: PayloadAction<Digimon[]>) {
      state.digimons = action.payload;
    },
    addFavorites: (state, action: PayloadAction<Digimon>) => {
      state.favorites = [...state.favorites, action.payload];
    },
  },
});

export const { setDigimon, addFavorites } = DigimonSlice.actions;
export default DigimonSlice.reducer;
