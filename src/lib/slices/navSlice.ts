import { createSlice } from "@reduxjs/toolkit";

interface NavState {
  activeSection: string;
  menuOpen: boolean;
}

const initialState: NavState = {
  activeSection: "home",
  menuOpen: false,
};

const navSlice = createSlice({
  name: "nav",
  initialState,
  reducers: {
    setActiveSection(state, action) {
      state.activeSection = action.payload;
    },
    toggleMenu(state) {
      state.menuOpen = !state.menuOpen;
    },
    closeMenu(state) {
      state.menuOpen = false;
    },
  },
});

export const { setActiveSection, toggleMenu, closeMenu } = navSlice.actions;
export default navSlice.reducer;
