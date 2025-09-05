//!  object destructuring  1

// let user={
//     userid:100,
//     username:"ram",
//     userage:25,
//     userloc:"goa",
//     fname:"dasarada"
// }
// let {userid,username,userage,userloc,fname}=user;
// console.log(userid);
// console.log(username);
// console.log(userage);
// console.log(userloc);
// console.log(fname);
//! 2    reinitiallization
// let user={
//     userid:100,
//     username:"ram",
//     userage:25,
//     userloc:"ayodhya",          //?  reinitiallization
//     fname:"dasarada",
//     userloc:{
//         loc:"aruku",
//         state:"ap"
//     },
// }
// let {userid,username,userage,userloc,fname,userloc:{loc,state}}=user;
// console.log(userid);
// console.log(username);
// console.log(userage);
// console.log(userloc);
// console.log(fname);
// console.log(loc);
// console.log(state);
//!3
// let user={
//     userid:100,
//     username:"ram",
//     userage:25,
//     loc:"ayodhya",          
//     fname:"dasarada",
//     userloc:{
//         loc:"aruku",
//         state:"ap"
//     }
// }
// let {userid,username,userage, loc,fname,userloc:{loc:l1,state}}=user;
// console.log(userid);
// console.log(username);
// console.log(userage);
// console.log(loc);
// console.log(fname);
// console.log(l1);
// console.log(state);
//!4
// let user={
//     userid:100,
//     username:"ram",
//     userage:25,
//     loc:"ayodhya",          
//     fname:"dasarada",
//     userloc:{
//         loc:{
//             country:"india"
//         },
//         state:"ap"
//     }
// }
// let {userid,username,userage, loc,fname,userloc:{loc:{country},state}}=user;
// console.log(userid);
// console.log(username);
// console.log(userage);
// console.log(loc);
// console.log(fname);
// console.log(country);
// console.log(state);
//!5
// let user={
//     userid:100,
//     username:"ram",
//     userage:25,
//     loc:"ayodhya",          
//     fname:"dasarada",
//     userloc:{
//         loc:{
//             loc:"vskp"
//         },
//         state:"ap"
//     }
// }
// let {userid,username,userage, loc,fname,userloc:{loc:{loc:l1},state}}=user;
// console.log(userid);
// console.log(username);
// console.log(userage);
// console.log(loc);
// console.log(fname);
// console.log(l1);
// console.log(state);

//! Array destructuring 1
// let arr=[10,20,30,40];
// let [a,b,c,d]=arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
//!2
// let arr=[10,20,30,40];
// let [a,b,,d]=arr;
// console.log(a);
// console.log(b);
// console.log(d);
//!3
// let arr=[10,20,[30,40],50];
// let [a,b,[c,d],e]=arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
//!4
// let arr=[10,20,[30,[40]],[50]];
// let [a,b,[c,[d]],[e]]=arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
//!5
// let arr=[10,20,,30,,,40];
// let [a,b,,c,,,d]=arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

//! rest parameter   1
// let mul=(...args)=>{
// let a=args.reduce((acc,cvalue)=>{
//     return acc*cvalue
// })
// return a
// }
// let res=mul(10,20,30,40)
// console.log(res);
//! 2
let add=(...args)=>{
    return args.map((ob)=>{
        return ob+10;
    });
}
let res=add(10,20,30,40)
console.log(res);