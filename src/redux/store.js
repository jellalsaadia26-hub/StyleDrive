import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import tripReducer from './tripSlice';
import requestReducer from './requestSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    trip: tripReducer,
    request: requestReducer,
  },
});

export default store;
