// fetch("https://api.github.com/users/hiteshchoudhary")
// .then(function(response){
//     console.log(response);
//     return response.json();
// })
// .then(function(data){
//     console.log(data);
// })
// // .catch((error)=>{
// //     console.log(error);
// //     console.log("error here");
// // })
// .finally(function(){
//     console.log("All Set");
// })

async function helloUser(){
    try {
        const response = await fetch("https://api.github.com/users/hiteshchoudhary");
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("error here")
        console.log(error);
    }
}

helloUser();
