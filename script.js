
let input1 = document.querySelector (".topping");

let input2 = document.querySelector (".cc");

let button = document.querySelector("button");

button.onclick = function(){
  console.log("button check");



let answer1 = input1.value;
console.log(answer1)

let answer2 = input2.value;
console.log(answer2)  



if(answer1=== "cherries" && answer2 === "cone"){
  console.log("Vanilla");

     picture.src = "van.jpg";
     text.innerHTML = "Vanilla";

  }else if(answer1=== "x" && answer2 === "x"){
  console.log("x");

  }  else {
    console.log("Not an option, try again!");
   
  }



  if(answer1=== "cherries" && answer2 === "cup"){
  console.log("Chocolate");

     picture.src = "choc.jpg";
     text.innerHTML = "Chocolate";

  }else if(answer1=== "x" && answer2 === "x"){
  console.log("x");

  }  else {
    console.log("Not an option, try again!");
   
  }


  if(answer1=== "sprinkles" && answer2 === "cup"){
  console.log("Strawberry");

     picture.src = "straw.jpg";
     text.innerHTML = "Strawberry";

  }else if(answer1=== "x" && answer2 === "x"){
  console.log("x");

  }  else {
    console.log("Not an option, try again!");
   
  }



if(answer1=== "sprinkles" && answer2 === "cone"){
  console.log("Cookies&Cream");

     picture.src = "cook.jpg";
     text.innerHTML = "Cookies & Cream";

  }else if(answer1=== "x" && answer2 === "x"){
  console.log("x");

  }  else {
    console.log("Not an option, try again!");
   
  }


    
};

