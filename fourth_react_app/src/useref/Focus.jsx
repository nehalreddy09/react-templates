import React,{useRef,useState} from 'react'

const Focus=()=>{

    //! create the reference
    // let inputreference(); //!16.8

    let inputref=createref() //! FBC and CBC
    // let inputref=useRef();
    // let handlevalue=()=>{
    //     console.log(inputref.current);
    //     inputref.current.focus();

    // }
    useEffect(()=>{
        inputref.current.focus();
    },[])
    return(
        <>
        <input type="text" name="" id="" ref={inputref} />
        {/* <button onclick={handlevalue}>click</button> */}
        </>
    );
}

export default Focus