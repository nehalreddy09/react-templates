import Child from "./Child";

let Parent =()=>{
    let user={
        userName:"shubhalakshmi",
        userage:20,
        ismarried:false
    }
    return <>
    <h1>hello parent component</h1>
    <Child ename="Raj" age={30} data={user}/>
    {/* <Child ename="rani" age={20}/> */}
    </>
}

export default Parent