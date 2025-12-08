import Player from "./Player";

export default function Log({logs}){  //untuk mengatur informasi urutan
    return(
        <div id="log">
            {logs.map((turn) => {
            const {square, player} = turn;
            const row = square.row+1;
            const col = square.col+1;

            return (
                <div key={`${turn.square.row}${turn.square.col}`}>{player} is filling row {row} and column {col}</div>
            )
            }
        )}
        </div>
    );
}