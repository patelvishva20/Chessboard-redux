import { configureStore } from '@reduxjs/toolkit';
import squareReducer from './squareSlice';

const store = configureStore({
  reducer: {
    square: squareReducer,
  },
});

export default store;
