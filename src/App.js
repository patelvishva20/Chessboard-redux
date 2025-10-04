import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleColor } from './squareSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const squares = useSelector((state) => state.square.squares);

  return (
    <div className="board">
      {squares.map((color, index) => {
        const isWhite = (Math.floor(index / 8) + index) % 2 === 0;
        const bgColor = color
          ? color
          : isWhite
          ? 'white'
          : 'black';

        return (
          <div
            key={index}
            className="square"
            style={{ backgroundColor: bgColor }}
            onClick={() => dispatch(toggleColor(index))}
          />
        );
      })}
    </div>
  );
}

export default App;

