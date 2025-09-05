//! method in js: whenever we are storing the function inside the key of an object then that function is know as method in js.

// let user={
//     userId:101,
//     username:"nani",
//     sayHello:function(){
//         console.log("hello world");
//     },
//     welcome(){
//         console.log("welcome to the reactjs class");
//     }
// }

// user.sayHello();

// user.welcome();

//* object destructuring

// let user={
//     userid:101,
//     username:"raj",
//     userAge:30,
//     ismarried:false,
//     address:{
//         city:"Nashik",
//         state:"MH"
//     }
// }

// let{userid,username,address:{city,state},userAge,ismarried}=user

// console.log(userid);
// console.log(username);
// console.log(userAge);
// console.log(ismarried);

// console.log(city);
// console.log(state);

//todo alis name: if we have two or more properties with same key name then during destructuring we have to use alias name.

// let user={
//     userid:101,
//     username:"raj",
//     userAge:30,
//     ismarried:false,
//     address:{
//         username:"nani",
//         city:"Nashik",
//         state:"MH"
//     }
// }

// let{userid,username,address:{username:loc,city,state},userAge,ismarried}=user

// console.log(username);
// console.log(loc);

//? Array destructuring: extracting the values of an array with the help of distincts variables is know as array destructuring

// let arr=[100,200,300,400];
// const [a,b,c,d]=arr

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// let arr2=[1000,2000,3000,4000];
// const [,,g,]=arr2

// console.log(g);

//todo Array Destructuring

// let nestedarr= [100,200["html","css","js"],300];

// let [a,b,[c,,e],f]=nestedarr;

// console.log(c);
// console.log(e);

//! Day 2------------------------------------------------------------------------

// let users=[
//     {
//         userName:"raj",
//         userAge:30
//     },
//     {
//         userName:"vishal;",
//         userAge:31
//     }
// ]

// let [a,b]=users
// console.log(a);
// console.log(b);

// let{userName,userAge}=a

// console.log(userName);
// console.log(userAge);

// let{userName:name,userAge:age}=b

// console.log(name);
// console.log(age);

//todo 2wayy-------------

// let[{userName,userAge},{userName:seconduser,userAge:age}]=users

// console.log(userName);
// xonsole.log(userAge);
// console.log(seconduser);
// console.log(age);


//! example-------------------------------------------------------------------------------------------------------------------

// let obj={
//     uname:"raj",
//     skills:["html","css","js",{frameworks:["angular js","vue js"]}],
//     ismarried:false,
//     address:{
//         contact:7013397439,
//         city:"hyderabad",
//         street:"ameerpet",
//     },
//     sayhello(){
//         console.log("hello people");
//     },
//     willgetmarried:null,
//     isworking:undefined
// }

// let {raj,skills:[a,b,c,{frameworks:[d,e]}],ismarried,address:{contact,city,street},sayhello,willgetmarried,isworking}=obj

// console.log(d);
// console.log(e);
// console.log(street);
// console.log(city);
// sayhello()

//!----------------------------------------------------------------------------------------------------------------------------------