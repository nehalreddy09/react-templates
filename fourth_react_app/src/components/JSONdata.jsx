import {useState} from "react";
import jsondata from "./MOCK_DATA.json"

let JSONdata=()=>{
    let [data,setDate]=useState(jsondata)
    //console.log(date);
    return<>
    {
        data.map((ele)=>{
            // console.log(ele);
            let{first_name,last_name,email,gender,ip_address}=ele
            return <>
            <h1>{`my name is ${first_name} and lastname is ${last_name} and email is ${email} and address is ${ip_address}`}</h1>
            </>
        })
    }</>
}

export default JSONdata