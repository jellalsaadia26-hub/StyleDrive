import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeTrip: null,
  previousTrips: [],
  loading: false,
};

const tripSlice = createSlice({
  name: 'trip',
  initialState,
  reducers: {
    setActiveTrip: (state, action) => {
      state.activeTrip = action.payload;
    },
    addPreviousTrip: (state, action) => {
      state.previousTrips.push(action.payload);
    },
    clearActiveTrip: (state) => {
      state.activeTrip = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setActiveTrip, addPreviousTrip, clearActiveTrip, setLoading } =
  tripSlice.actions;
export default tripSlice.reducer;
