import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  squares: Array(64).fill(null), // 8x8 chessboard
};

const squareSlice = createSlice({
  name: 'square',
  initialState,
  reducers: {
    toggleColor: (state, action) => {
      const index = action.payload;
      const currentColor = state.squares[index];

      if (currentColor === 'yellow') {
        state.squares[index] = 'white';
      } else if (currentColor === 'red') {
        state.squares[index] = 'black';
      } else if (index % 2 === 0) {
        state.squares[index] = 'yellow'; // white → yellow
      } else {
        state.squares[index] = 'red'; // black → red
      }
    },
  },
});

export const { toggleColor } = squareSlice.actions;
export default squareSlice.reducer;
