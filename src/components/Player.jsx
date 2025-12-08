import { useState } from "react";

export default function Player({initialName, symbol, isActive, onChangeName}){
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);

    function handleEditClick(){
        setIsEditing((editing)=> !editing);
        
        if(isEditing){
        onChangeName(symbol, playerName)}
    }

    function handleEditName(e){
        setPlayerName(e.target.value);
    }

    let editablePlayerName =  <span className="player-name">{playerName}</span>;

    if(isEditing){
        editablePlayerName = <input type="text" required value={playerName} onChange={handleEditName}/>; //pelajari fungsi value prop di dalam input
    }

    return(
        <li className={isActive?'active':undefined}>
            <span className="player">
           {editablePlayerName}
            <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? 'save' : 'edit'}</button>
          </li>
    );
}