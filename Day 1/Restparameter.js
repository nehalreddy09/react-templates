//! Rest parameter: it is used to pass the indefinite number of arguments in a function
//? syntax: ...arrayName

// function demo(ename,...args){
//     console.log(args);
//     console.log(ename);
// }

// demo(10,20,30,40,50)


//! ------------------------------------------------------------------------------

//todo example 2-----------------------

// let demo=(...args)=>{
//     console.log(args);
//     // console.log(arguments);
// }

// demo(10,20,30,40,50)

// todo ---------------------------------

//? -------------------------------------------------------------------------------
//? if we are passing the initial value then first element of an array will be stored inside the acc during first iteration

// let arr=[10,20,30,40,50]
// let result=arr.reduce((acc,cvalue)=>{
//     //console.log(acc);
//     return acc+cvalue
// })

// console.log(result);
//?---------------------------------------------------------

//!-----------------------------------------------------
let sum=(...args)=>{
    let a=args.reduce((acc,cvalue)=>{
        return acc+cvalue
    })
    return a
}
let result =sum(10,20,30,40,50)
console.log(result);
//! ----------------------------------------------------

