import React, { useState } from "react";
import Squares from "./Squares";
import "../App.css";

const Board = () => {
    const [state, setState] = useState(Array(9).fill(null));
    const [decide, setDecide] = useState(true);

    function recordFilled(index) {
        if (state[index] != null) {
            return;
        }
        const copyArray = [...state];
        copyArray[index] = decide ? "X" : "O";
        setState(copyArray);
        setDecide(!decide);
    }
    function checkWinner() {
        const winnerArray = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [6, 4, 2],
        ];
        for (let x of winnerArray) {
            let [a, b, c] = x;
            if(state[a] !== null && state[a] === state[b] && state[a] === state[c]){
                return state[0];
            }
        }
        let count = 0;
        for (let x of winnerArray) {
            let [a, b, c] = x;
            if(state[a] !== null && state[b] !== null && state[c] !== null){
                count++;
            }
        }
        if (count === 8) return "No one";
    return false;
    }
    return checkWinner() ? (<>
        <div>{checkWinner()} is a winner.</div><button onClick = {()=>setState(new Array(9).fill(null))} >Play again</button>
    </>
) : (
      <>
        <div className="board-container">
          <div className="board-row">
            <Squares
              title={state[0]}
              onclick={() => {
                recordFilled(0);
              }}
            />
            <Squares
              title={state[1]}
              onclick={() => {
                recordFilled(1);
              }}
            />
            <Squares
              title={state[2]}
              onclick={() => {
                recordFilled(2);
              }}
            />
          </div>
          <div className="board-row">
            <Squares
              title={state[3]}
              onclick={() => {
                recordFilled(3);
              }}
            />
            <Squares
              title={state[4]}
              onclick={() => {
                recordFilled(4);
              }}
            />
            <Squares
              title={state[5]}
              onclick={() => {
                recordFilled(5);
              }}
            />
          </div>
          <div className="board-row">
            <Squares
              title={state[6]}
              onclick={() => {
                recordFilled(6);
              }}
            />
            <Squares
              title={state[7]}
              onclick={() => {
                recordFilled(7);
              }}
            />
            <Squares
              title={state[8]}
              onclick={() => {
                recordFilled(8);
              }}
            />
          </div>
        </div>
      </>
    );
}

export default Board;