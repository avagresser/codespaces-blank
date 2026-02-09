
let input1 = document.querySelector (".topping");

let input2 = document.querySelector (".cc");

let button = document.querySelector("button");

button.onclick = function(){
  console.log("button check");
  
let answer1 = input1.value;
console.log(answer1)

let answer2 = input2.value;
console.log(answer2)  
    
};

if(input1 ==="cherries" && input2 === "cone")
{console.log("van w cherry");
alert("Vanilla with Cherries")
  } else {
    console.log("no");
    alert("Not an option, try again!")
  }

if(input1 ==="cherries" && input2 === "cup")
{console.log("Choc w cherry");
alert("Chocolate with Cherries")
  } else {
    console.log("no");
    alert("Not an option, try again!")
  }

if(input1 ==="sprinkles" && input2 === "cone")
{console.log("van w sprinkles");
alert("Vanilla with sprinkles")
  } else {
    console.log("no");
    alert("Not an option, try again!")
  }

if(input1 ==="sprinkles" && input2 === "cup")
{console.log("straw w sprinkles");
alert("strawberry with sprinkles")
  } else {
    console.log("no");
    alert("Not an option, try again!")
  }
