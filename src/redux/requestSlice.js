import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userLocation: null,
  selectedBarber: null,
  activeRequest: null,
  bids: [],
};

const requestSlice = createSlice({
  name: 'request',
  initialState,
  reducers: {
    setUserLocation: (state, action) => {
      state.userLocation = action.payload;
    },
    setSelectedBarber: (state, action) => {
      state.selectedBarber = action.payload;
    },
    setActiveRequest: (state, action) => {
      state.activeRequest = action.payload;
    },
    setBids: (state, action) => {
      state.bids = action.payload;
    },
    clearActiveRequest: (state) => {
      state.activeRequest = null;
      state.bids = [];
    },
  },
});

export const {
  setUserLocation,
  setSelectedBarber,
  setActiveRequest,
  setBids,
  clearActiveRequest,
} = requestSlice.actions;
export default requestSlice.reducer;
