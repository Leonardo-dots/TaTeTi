export function Board({board, getClassName, updateBoard}){
    return (
        <section className="board">
            {board.map((value, index) => (
                <div key={index} className={getClassName(index)} onClick={()=> updateBoard(index)}>
                    { value }
                </div>))}
        </section>)}