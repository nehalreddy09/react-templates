import React, {useState} from 'react'

const Condition=()=>{


    let [count,letcountone]=useState(-2);
    let handledecrement=()=>{
        setcount(count-1);
    }
    if(count>0){
        return<>
        <h1>{count} is positive</h1>
        </>
    }else{
        return<>
        <h1>{count} is negative number</h1>
        <button onclick={handleIncrement}>increment</button>
        </>
    }

}


export default Condition