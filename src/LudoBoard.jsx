import {useState} from "react";
export default function LudoBoard() {
    let [moves,setMoves]=useState({blue:0,yellow:0,green:0,red:0});
   // let [count,setCount]=useState(0);
   let [arr,setArr]=useState(["no moves"]);
    let updateBlue=()=>{
        moves.blue+1;
        setMoves({...moves,blue:moves.blue+1});
         setArr([...arr, "Blue moved"]);
    }
     let updateYellow=()=>{
        moves.yellow+1;
        setMoves({...moves,yellow:moves.yellow+1});
         setArr([...arr, "Blue moved"]);
    }
     let updategreen=()=>{
        moves.green+1;
        setMoves({...moves,green:moves.green+1});
         setArr([...arr, "Blue moved"]);
    }
     let updatered=()=>{
        moves.red+1;
        setMoves({...moves,red:moves.red+1});
         setArr([...arr, "Blue moved"]);
    }
    return (<div>
       <p>Games</p> 
       <p>{arr}</p>
       <div className="board">
<p>Blue moves={moves.blue}</p>
<button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
<p>Yellow moves={moves.yellow}</p>
<button style={{backgroundColor:"yellow"}} onClick={updateYellow}>+1</button>
<p>Green moves={moves.green}</p>
<button style={{backgroundColor:"green"}} onClick={updategreen}>+1</button>
<p>Red moves={moves.red}</p>
<button style={{backgroundColor:"red"}} onClick={updatered}>+1</button>
       </div>
       
    </div>)
}