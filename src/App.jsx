import { useState } from "react"
import { Modal } from "./components/modal";
import { useTaTeTi } from "./CustomHooks/useTaTeTi";
import { Board } from "./components/board";

export function App(){
    const [lightTheme, setLightTheme] = useState(true);
    const { board, turn, winner, draw, updateBoard, resetBoard } = useTaTeTi();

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
            <Board board={board} getClassName={className} updateBoard={updateBoard}/>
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