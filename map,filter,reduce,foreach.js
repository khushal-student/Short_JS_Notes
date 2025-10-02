const name = "Khushal Kumar"

// for (const key in name) {
//     x = key;
//     console.log(key);
// }
// console.log("hello",x);

const heroes = ["iron man","hulk","loki","thor","spiderman","dr strange","captain america"];

// const x = heroes.forEach( function(val){
//     console.log(val);
//     return val;
// } )
// console.log(x);

// const y = heroes.filter( (num)=> {
//     console.log(num.length>8)
//     return num.length>8
// })
// console.log(y);

// const z = heroes.map( (val)=> val+"Hello")
// console.log(z);

const b = heroes.filter((a)=> a.length>=8)              // to compare and return
                .filter((a)=> a.startsWith("s"))        //return
                .map( (a)=> 'Hello '+a)          //to add or do any task and return
                // .forEach((a)=> console.log(a));     // Does Not Return Anything

// console.log(b);          //foreach not returning anything
// console.log(heroes);

                        // Both reduce Examples Are Important

// const c = [10,20,30,40,50];
// const d = c.reduce((ac,x)=>{
//     console.log(x,ac);
//     return x+ac;
// })
// console.log(c);


const c = [10,20,30,40,50];
const d = c.reduce((ac,x)=>{
    // console.log(x,ac);
    return x+ac;
},10)
// console.log(c);
// console.log(d);