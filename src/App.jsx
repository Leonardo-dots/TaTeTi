import { use, useState } from "react"
import { Modal } from "./components/modal";

export function App(){

    const [board, setBoard] = useState(Array(9).fill(null));
    const [turn, setTurn] = useState("X");
    const [lightTheme, setLightTheme] = useState(true);

    //combinaciones ganadoras del juego.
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

    //checkear ganador del juego
    const isWinner = (board) =>{
        for(let combinations of WIN_CONBINATIONS){
            const [a, b, c] = combinations;
            if(board[a] && board[a] === board[b] && board[a] === board[c]){
                return board[a];
            }
        }
        return null;
    }

    const isDraw = (board, winner) =>{
        return board.every(cell => cell !== null) && !winner;
    }

    const resetBoard = () =>{
        setBoard(Array(9).fill(null));
        setTurn("X");
    }

    //En cada render se verifica ganador o empate.
    const winner = isWinner(board);
    const draw = isDraw(board, winner);

    // Actualizacion de la tabla por cada cambio.
    const updateBoard = (index) =>{
        const newBoard = [...board];

        if(newBoard[index]) return;
        if(winner || draw) return;

        newBoard[index] = turn;
        setBoard(newBoard);

        setTurn(prev => prev === "X" ? "O" : "X");
    }

    //estilos condicionales para darle forma al tablero
    const className = (index) =>{
        if(index == 1 || index == 7) return "cell vertical";
        if(index == 3 || index == 5) return "cell horizontal";
        if(index == 4) return "cell vertical horizontal";
        return "cell";
    }

    return (
        <main className={`tres-en-raya ${lightTheme ? "" : "dark"}`}>
            {/* <button onClick={() => setLightTheme(prev => !prev)} className="change-theme">Cambiar Tema</button> */}
            <label className="switch">
                <input type="checkbox" onChange={() => setLightTheme(prev => !prev)}/>
                <span className="slider"></span>
            </label>
            <h1>Tres en Raya</h1>
            <section>
                {board.map((value, index) =>(
                    <div onClick={() => updateBoard(index)} className={className(index)} key={index}>{value}</div>
                ))}
            </section>
            <button className="reset-button" onClick={resetBoard}>Empezar de nuevo</button>
            {(winner || draw) && <Modal winner={winner} resetBoard={resetBoard}/>}
            <aside>
                <h2>Turn</h2>
                <div className={turn === "X" ? "turn" : ""}>X</div>
                <div className={turn === "O" ? "turn" : ""}>O</div>
            </aside>
        </main>
    )
}