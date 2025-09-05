let Child=(props)=>{

    console.log(props);
    return<>
    <h1>{props.ename}</h1>
    <h1>{props.age}</h1>
    <h1>{props.data.userName}</h1>
    </>
}

export default Child