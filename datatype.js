"use strict";
// let x =25;
// var y = 20;
// let z;
// z = x+y;
// console.log([x,y,z]);
// alert("Hello"); We are using node js not browser
// console.log(3-30);

// datatype
/*
    Number
    String
    Boolean
    Bigint
    Null
    Undefined
    symbol
    object
*/

// console.log(typeof(""));
console.log(typeof(null));
// console.log(typeof(15));

// Both Are Same Typeof
// console.log(typeof(""));
// console.log(typeof "");

let n = "55a";
// console.log(typeof n);
console.log(typeof Number(n));
// let x = Number(n)
// console.log(x);


// console.log(1 + 2 + "3" + 4);

if ("2" > 1)
{
    console.log("Hello");
}

console.log(5 == "5");
console.log(5 === "5");

let bignumber = 36n; //For Bigint we use n
console.log(typeof bignumber);