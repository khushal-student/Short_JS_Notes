// JS PROTOTYPE

// const user = {
//     name : "Khushal Kumar",
//     college : "SKIT Jaipur",
//     lives : "Jaipur"
// }

// let str = "naitik";

// Object.prototype.names = function(){
//     return user.name;
// }
// String.prototype.live = function(){
//     return `Hello ${user.name}`;
// }

// const username = user.names();
// const userlives = str.names();
// console.log(username)
// console.log(userlives);


// class one{
//     constructor(username){
//         this.username = username
//     }
//     Hello() {
//         console.log(`Hello ${this.username}`);
//     }
// }

// const user = new one("KK")
// user.Hello()

class user{
    constructor(username,email,password){
        this.username = username;
        this.email = email;
        this.password = password;
    }
    encryptpassword(){
        return `${this.password}helloworld`
    }
    userdetails(){
        return `Username is :- ${this.username} and Email is :- ${this.email}`;
    }
}

class admin extends user{
    login(){
        console.log("login successfully" )
    }
    know(){
        console.log("Administrator Account");
    }
    greeting(){
        return  this.username;
    }
}

const user1 = new user("Khushal","kk@gmail.com","123@123");

console.log(user1.encryptpassword());
console.log(user1.userdetails());

const admin1 = new admin();

console.log(admin1.encryptpassword());
admin1.login();
admin1.know();
admin1.greeting();