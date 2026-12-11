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