export function Modal({winner, resetBoard}){
    return (
        <div className="modal">
            <h2>{winner ? `El ganador es ${winner}` : "Empate"}</h2>
            <button onClick={resetBoard}>Empezar de nuevo</button>
        </div>
    )
}