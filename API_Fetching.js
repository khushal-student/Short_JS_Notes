let username = "Khushal";
const url = `https://api.genderize.io?name=${username}`;


                                // API Fetching By Fetch() Method
fetch(url)
.then(function(response){
    return response.json();
})
.then(function(data){
    console.log(data.name);
    console.log(data.gender);
    console.log(data.probability);
})
.catch(function(error){
    console.log("Error Is = " , error);
})
.finally(function(){
    console.log("API Fetch Done");
})


                                // API Fetching By Async and Await Method
// async function fetchingapi(){
//     const response = await fetch(url);
//     const data = await response.json();
//     console.log(data.name);
//     console.log(data.gender);
//     console.log(data.probability);
// }
// fetchingapi();


                                // API Fetching By XMLhttprequest Method

// const xhr = new XMLHttpRequest();
// // const xhr = new XMLHttpRequest();
// xhr.open('GET',url);
// xhr.onreadystatechange = function state() {
//     console.log("Hello");
// }
// xhr.send();