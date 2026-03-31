import { useState } from "react"

const WIN_CONBINATIONS = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5 ,8],
        [0, 4, 8],
        [2, 4, 6],
    ]

    const TURN = {
        X: "X",
        O: "O",
    }

export function useTaTeTi(){
    const [board, setBoard] = useState(Array(9).fill(null));
    const [turn, setTurn] = useState(TURN.X);

    //Check Ganador
    const isWinner = (board) =>{
        for(let combinations of WIN_CONBINATIONS){
            const [a, b, c] = combinations;
            if(board[a] && board[a] === board[b] && board[a] === board[c]){
                return board[a];
            }
        }
        return null;
    }

    //Check Empate
    const isDraw = (board, winner) =>{
        return !winner && board.every(cell => cell !== null);
    }

    const winner = isWinner(board);
    const draw = isDraw(board, winner);

    //Actualizacion Tablero
    const updateBoard = (index) =>{

        const newBoard = [...board];
        if(newBoard[index]) return;
        if(winner || draw) return;

        newBoard[index] = turn
        setBoard(newBoard);
        setTurn(prev => prev === TURN.X ? TURN.O : TURN.X);
        
    }

    //Reset Tablero
    const resetBoard = () =>{
        setBoard(Array(9).fill(null));
        setTurn(TURN.X);
    }

    return { board, turn, winner, draw,  updateBoard, resetBoard };
}