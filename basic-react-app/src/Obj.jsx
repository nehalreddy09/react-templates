import { useState } from "react";

export default function Obj() {

    let [move,setMove] = useState({blue:0, red:0, yellow:0, green:0});

    let updateBlue=()=>{
        setMove((prevMove)=>{
            return {...prevMove,blue:prevMove.blue+1};
        });
    };
    let updatered=()=>{
        setMove((prevMove)=>{
            return {...prevMove,red:prevMove.red+1};
        });
    };
    let updateyellow=()=>{
        setMove((prevMove)=>{
            return {...prevMove,yellow:prevMove.yellow+1};
        });
    };
    let updategreen=()=>{
        setMove((prevMove)=>{
            return {...prevMove,green:prevMove.green+1};
        });
    };

    return(
        <div>
            <p>Game Begins!</p>
            <div className="Board">
                <p>Blue moves={move.blue}</p>
                <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
                <p>Blue moves={move.red}</p>
                <button style={{backgroundColor:"red"}} onClick={updatered}>+1</button>
                <p>Blue moves={move.yellow}</p>
                <button style={{backgroundColor:"yellow"}} onClick={updateyellow}>+1</button>
                <p>Blue moves={move.green}</p>
                <button style={{backgroundColor:"green"}} onClick={updategreen}>+1</button>
            </div>
        </div>
    );
}