// let age = 19 ;
// let a = age>18? "over 18": "under 18";
// console.log(a);
// let sum = 0;
// for(let i = 0 ; i < 15; i++){
//    sum += sum*i;
// }
// console.log(sum);
// function
// function sum ( a , b){
//     return a+b;
// }

// console.log(sum(4,8));

// const sum = ( a, b) =>{
//     return a+b;
// }
// console.log(sum(98,87));
// let boy1 = "sumit"
// let boy2 = "ravi"
// let sentance = `"${boy1} is a frnd of ${boy2}`
// console.log(sentance)
// let arr = [1,2,3,4,5,6]
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }
// arr.forEach(element => {
//     let p = element * element;
//     console.log(p);
// });
// let arr = ("akhand");
// let a = Array.from(arr);
// console.log(a);
// let a = [1,2,3,4,5,5,5,5 ,5,5 ,5 ,6]
// for(let i of a ){
//     console.log(i);
// }
// for(let i in a ){
//     console.log(i);
// }
// Promise
// let p = new Promise((resolve, reject) => {
//     let sucess = true;
//     if (sucess) {
//         resolve("done");
//     } else{
//         reject("Error");
//     }
//     console.log("heeelo world");
// })

// p.then ((result) => {
//     console.log(result);
// })
// p.catch ((error) => {
//     console.log(error)
// })
//multiple handler
// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         // alert("hey i am resolves");
//         resolve(1);
//     } , 2000)
// })
// p1.then(() => {
//     console.log("this promise resolved ");
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve (4)
//         }, 3000);
//     })
// }).then((value) => {
//     console.log (value);
// })
// p1.then(() =>{
//     console.log("ok");
// })
//promise API
// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("value 1")
//     }, 1000);
// })
// let p2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//     //   reject(new Error("Error") )
//         resolve("value 3")

//     }, 2000);
// })
// let p3 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("value 3")
//     }, 3000);
// })
// p1.then((value ) => {
//     console.log (value);
// })
// p2.then((value ) => {
//     console.log (value);
// })
// p3.then((value ) => {
//     console.log (value);
// })
// let promise_all = Promise.all([p1, p2, p3])
// let promise_all = Promise.allSettled([p1, p2, p3])
// let promise_all = Promise.race([p1, p2, p3])
// let promise_all = Promise.any([p1, p2, p3])
// let promise_all = Promise.any([p1, p2, p3])
// let promise_all = Promise.resolve(6)
// let promise_all = Promise.reject(new Error("Error"))
// promise_all.then((value) => {
//     console.log (value)
// })

//async /Await

// async function ap () {
//     let delhi = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("23 deg ")
//         }, 1000);
//     })
//     let banglore = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("24 deg ")
//         }, 2000);
//     })
//     // delhi.then(alert)
//     // banglore.then(alert)
//     console.log("Fetching delhi data")
//     let dl = await delhi
//     console.log("Done Dl " + dl)
//     console.log("Fetching banglore data")
//     let bl = await banglore
//     console.log("Done Bl " + bl)
//     return [dl , bl]
// }

// console.log("welcome to our class")
// let a = ap()
// a.then((value) => {
//     console.log(value)
// })

// Error HANDLING

// setTimeout(() => {
//     console.log("hello 1")
// }, 1000);
// //handling
// //try and catch only work syncronic not for future excution
// try {
//     console.log(Rahul)
// } catch (error) {
//     console.log("Error")
// }
// setTimeout(() => {
//     console.log("hello 2")
// }, 2000);
// setTimeout(() => {
//     console.log("hello 3")
// }, 3000);
// setTimeout(() => {
//     console.log("hello 4")
// }, 4000);
// setTimeout(() => {
//     console.log("hello 5")
// }, 5000);

//Errror Object / custom error
// try {
//     console.log(rahul)
// } catch (error) {
//     console.log(error.name)
//     console.log(error.message)
//     console.log(error.stack)
// }

// custom Error
// try {
//     let a = prompt("Enter our age")
//     let age = Number.parseInt(a)
//     if (age > 120) {
//         throw new Error("This is not True");

//     }
//     // throw new ReferenceErrorError("kala");
// } catch (error) {
//     console.log(error.name)
//     console.log(error.message)
//     console.log(error.stack)
// }

//the finally clause
// try {
//     console.log(program)
// } catch (error) {
//     console.log("This is A Error ")
// }
// finally{
//     console.log("this is finally")
//     //Close the file
//     //Exit the Loop
//     //Write to the Log file
// }
// const loadscript = async(src) =>{
//     return new Promise((resolve, reject) => {
//         let script = document.createElement("Script")
//         script.src = src
//         script.onload = () =>{
//             resolve(src + " done")
//         }
//         document.head.append(script)

//     })
// }
// let a = loadscript("https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js")
// a.then((value) => {
//     console.log(value)
// })
// const main1 = async () =>{
//     console.log(new Date().getMilliseconds())
//     let a = await loadscript("https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js")
//     console.log(a)
//     console.log(new Date().getMilliseconds())
// }
// main1()

// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("hello ")
//     }, 1000);
// })
// let p2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("hello 2 ")
//     }, 1000);
// })
// let p3 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         console.log("hello  3")
//     }, 1000);
// })

// const run = async()=> {
//     console.time("run")
//     let a1 = p1()
//     let a3 = p2()
//     let a2 = p3()

//     let all = await Promise.all([a1, a2 , a3])
//     console.timeEnd("run")
// }

// run()

//fetch API

// let p = fetch("https://goweather.herokuapp.com/weather/Ny")
// p.then((responce) => {
//     console.log(responce.status)
//     console.log(responce.ok)
//     return responce.json()
//     // return responce.text()
// }).then((value2) => {
//     console.log(value2)
// })

//prototype and  __proto__

// let a = {
//     name2 : "akhand",
//     language : "js",
//     run :() => {
//         alert("self run")
//     }
// }
// console.log(a)

// let p = {
//     run : () => {
//         alert("run")
//     }
// }

// p.__proto__ = {
//     name: "jackie"
// }

// a.__proto__ = p
// a.run()
// console.log(a.name)

//classes and objects

// class my {
//     submit() {
//         alert(this.name + " : submit on this train " + this.trainno)
//     }
//     cancel(){
//         alert(this.name + " : cancel on this train " + this.trainno)
//     }
//     fill(formname , trainno){
//         this.name = formname,
//         this.trainno = trainno
//     }
// }

// let a = new my()
// a.fill("akhand ", 121232)
// let b = new my()
// b.fill("sumit", 343434)
// let b2 = new my()
// b2.fill("sumit", 5545454)
// a.submit()
// b.submit()
// b.cancel()
// b2.cancel()
// a.cancel()

// constructor
// class Railway {
//     constructor(formname , trainno){
//         console.log("Constructor Called" + formname + " " + trainno)
//         this.name = formname,
//         this.trainno = trainno
//     }

//     submit() {
//         alert(this.name + " : Your data submit on this train " + this.trainno)
//     }
//     cancel(){
//         alert(this.name + " : your Train cancel on this train " + this.trainno)
//     }

// }

// let a = new Railway("akhand ", 121232)
// // a.fill("akhand ", 121232)
// let b = new Railway("sumit", 343434)
// // b.fill("sumit", 343434)
// let b2 = new Railway("sumit", 5545454)
// // b2.fill("sumit", 5545454)
// a.submit()
// b.submit()
// b2.submit()
// b.cancel()
// b2.cancel()
// a.cancel()
// class Railway {
//   constructor(formname, trainno, address) {
//     console.log("Constructor Called" + formname + " " + trainno);
//     ((this.name = formname),
//       (this.trainno = trainno),
//       (this.address = address));
//   }

//   perview() {
//     alert(this.name + " : Your train " + this.trainno + "And your Address is " + this.address);
//   }
//   submit() {
//     alert(this.name + " : Your data submit on this train " + this.trainno);
//   }
//   cancel() {
//     this.trainno = 0;
//     alert(this.name + " : your Train cancel on this train no :  " + this.trainno);
//   }
// }
// let a = new Railway("akhand ", 121232, "Vill - tikari , post - tikari");
// let b = new Railway("sumit", 343434, "vill - something");
// let b2 = new Railway("sumit", 5545454, "vill - something");
// a.perview()
// a.submit()
// // a.perview()
// a.cancel()
// a.perview()

//inheritance & extends 

// class animal {
//   constructor(name , color ) {
//     this.name= name 
//     this.color = color
//   }
//   shout(){
//     console.log(`${this.name} is Shouting ${this.color}`)
//   }
//   run(){
//     console.log(`${this.name} is runing ${this.color}`)
//   }
// }

// class monkey extends animal{
//   eatbanana(){
//     console.log(`${this.name} is eating banana`)
//   }
// }

// let m = new animal("ravi ", "yellow")
// let m2 = new monkey("dua ", "black")
// let m3 = new monkey("samay ", "white")
// m.shout()
// m2.eatbanana()
// m3.eatbanana()

//method overridding
// class Employee {
//   constructor() {
    
//     console.log("wriiten constructor")
//   }
//   login(){
//     console.log("Employee Logined")
//   }
//   logout(){
//     console.log("Employee Logouted")
//   }
//   requestleave(leaves){
//     console.log(`Leave is granted ${leaves}`)
//   }
// }

// class programmer extends Employee {
//   constructor(name) {
//     super(name)
//     console.log("new constructor")
//   }
//   requestcoffe(x){
//     console.log(`Requested ${x} coffe`)
//   }
//   requestleave(leaves){
//     super.requestleave(4)
//     console.log("One Extera Leave is Granted")
//   }
// }

// let akhand = new programmer ("akhand")
// akhand.login()
// akhand.requestleave(5)


//overridding with constructor - easy 
//static method
// class animal {
//   constructor(name) {
//     this.name = animal.capitalize(name)
//   }
//   walk(){
//     console.log("Animal " + this.name + " is walking .")
//   }
//   static capitalize(name){
//     return name.charAt(0).toUpperCase() + name.substr(1, name.length)
//   }
// }

// j = new animal("jack")
// j.walk()


// get , set , instanceof

// class animal {
//   constructor(name ) {
//     this._name = name  
//   }
//   fly(){
//     console.log("I am Flying")
//   }
//   get name(){
//     return this._name
//   }
//   set name(newName) {
//     this._name = newName 
//   }
// }

// class rabbit extends animal {
//   eatCarrot(){
//     console.log("Eating Carrot")
//   }
// }
// let a = new rabbit("Bruno")
// a.fly()
// console.log(a.name)
// a.name = "Bunty"
// console.log(a.name)
// let c = 56

// console.log(a instanceof animal)
// console.log(a instanceof rabbit)
// console.log(c instanceof animal)

//IIFE 

// let a = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(878)
//     }, 4000);
//   })
// }
// (async  () => {
//   let b = await a()
//   console.log(b)
//   let c = await a()
//   console.log(c)
//   let d = await a()
//   console.log(d)
// })()

// //Destructuring assignment and spread operator
// let arr = [1,2,3,4,55,44,34]
// let [a,b,c ,d , ...rest] = arr
// console.log(a,b,c,d,rest)

// let arr = { a : 21 , b : 23}
// let {a ,b} = arr
// console.log (a,b)


//spread

// let arr = [24,6,10]
// let a = {...arr}
// // console.log(a)

// function sum (a, b, c) {
//   return (a+b+c)
// }
// console.log(sum(...arr))

// let object = {
//   name : "akhand",
//   company : "XYZ",
//   address : "AABBCC"
// }

// console.log({...object, name: "karan" , company: "DDY"})


//local and global scope

//block scope - function scope - global scope

// closures