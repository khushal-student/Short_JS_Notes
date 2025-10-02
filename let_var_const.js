let a = 1;      //it has a scope throughout which we can use it. Value can be changed throughout the program

const b = 5; // It also has an scope but it's value can't be changed throughout the program 

var c = 10; //It does not have any scope but it can change

            // Examples Of let,const,var

(function x(){
    x1 = 10;
    let x2 = 20;
    console.log(x1+x2);
    x2 = 50
    console.log(x1+x2);
    const x3 = 100;
    console.log(x3);
    // x3 = 120         Value can't be change gives an error
    console.log(x3);
    const x4 = 50;
    console.log(x4);
    // x4 = 60
    console.log(x4);

    console.log(a)
    console.log(b)
    console.log(c)

    var x5 = 150;
    console.log(x5);
})();
// x();
console.log(a);