import {Fragment,useState} from "react";

let Demo=()=>{
    let users=[{
        userName:"Raj",
        Location:"Hyd"
    },
    {
        userName:"Teja",
        Location:"Bangalore" 
    },
    {
        userName:"Sai",
        Location:"Nashik"
    }]

let [user,setUser]=useState(users);
return<>
        {
            user.map((ele,index)=>{
                return <Fragment key={index}>
                    <h1>{ele.userName}</h1>
                    <h1>{ele.Location}</h1>
                </Fragment>
            })
        }</>
}

export default Demo