// class App{
//     a=10;
//     static b=30;
//     constructor(ename,eid){
//         this.ename=ename;
//         this.eid=eid;
//     }
//     static demo(){
//         console.log('This is static method');
//     }
//     sayHello(){
//         console.log('non-static method');
//     }
// }

// console.log(App.b);
// console.log(App.demo());
// let app=new App('yash','101');
// console.log(app.sayHello());
// console.log(app);

//!--------------------------------------------------------------------------

class Parent{
    constructor(pid,pname){
        this.pid=pid;
        this.pname=pname;
    }
}

class Child extends Parent{
    constructor(pid,pname,page){
        super(pid,pname);
        this.page=page
    }
}

let p=new Parent(101,"raj");
console.log(p);

let c=new Child(102,"rani",21);
console.log(c);
