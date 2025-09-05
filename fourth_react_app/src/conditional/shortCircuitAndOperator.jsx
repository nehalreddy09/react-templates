import React,{useState}  from 'react'

const shortCircuitAndOperator =()=>{
    let [islogged,setIslogged]=useState(true)
    return(
        <>
        <h1>shortCircuitAndOperator</h1>
        {
            islogged && <h1>user logged</h1>
        }
        </>
    )
}

export default shortCircuitAndOperator