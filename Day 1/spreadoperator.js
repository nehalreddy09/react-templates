//! spread operator - spread the operators from array

//?------------------------------------------------------

// let arr=[10,20,30,40,50,60];

// console.log(...arr);

// let newArr=[...arr]
// console.log(newArr);

//?--------------------------------------------------------

//todo -----------------------------------------------------

// let initialchars=["A","B","c"];
// let allchars=[...initialchars,"D","E","F"]
// console.log(allchars);

//todo ------------------------------------------------------

//!-----------------------------------------------------------

// let arr=[10,20,30,40,50]

// function sum(a,b,c,d,e){
//     return a+b+c+d+e
// }

// let result =sum(...arr)
// console.log(result);

//!--------------------------------------------------------------

//?---------------------------------------------------------------
// let user={
//     userName:"Raj",
//     userAge:20,
//     ismarried:false
// }
// console.log({...user});
//?----------------------------------------------------------------

//todo -------------------------------------------------------------
// let user1={
//     userName:"vishal",
//     userAge:30,
//     ismarried:false
// }

// let user2={
//     userName:"raj",
//     userAge:31,
//     ismarried:true
// }

// console.log({...user2,...user1});
//todo --------------------------------------------------------------

//!-----------------------------------------------------------------------
// let user1={
//     userName:"vishal",
//     userAge:30,
//     ismarried:false
// }

// let user2={
//     Name:"raj",
//     Age:31,
//     married:true
// }

// console.log({...user2,...user1});
//!------------------------------------------------------------------------

//?------------------------------------------------------------------------
// let user1={
//     userName:"Raj",
//     userAge:30,
//     ismarried:false
// }

// for(const element of Object.keys(user1)){
//     console.log(user1[element]);
// }
//?------------------------------------------------------------------------

//todo---------------------------------------------------------------------
// let user1={
//     userName:"Raj",
//     userAge:30,
//     ismarried:false
// }

// console.log(user1.userName);
// console.log(user1["userName"]);

// for(const element in user1){
//     console.log(user1[element]);
// }
//todo---------------------------------------------------------------------

//?-------------------------------------------------------------------------
let user={
    age:30,
    ismarried:false
}

console.log(user);

Object.defineProperty(user,"userName",{
    value:"Raj",
    writable:false, //! it specify regarding the updation of value
    configuration:false, //! it specify regarding removing/deleteing the value
    enumerable:true //! it will specify this regarding taking part in loop
})

console.log(user);
console.log(user.userName);

delete user.userName
console.log(user);

for(const ele in user){
    console.log(ele);
}


//?-------------------------------------------------------------------------