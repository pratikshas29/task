import { configureStore } from '@reduxjs/toolkit';
import dataReducer from './slices/dataSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    data: dataReducer,
    auth: authReducer,
  },
});