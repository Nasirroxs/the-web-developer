// const bestColor = "Purple";
// const quote = 'You had me at "hello"';

// console.log("The best color: " + bestColor + " Quote of the day: " + quote);


// let address = "Chennai";

// console.log(address.indexOf("Chen"));
// console.log(address.indexOf("nai"));


const numbers = [45, 4, 9, 16, 25];
let txt = "";
numbers.forEach(myFunction);

function myFunction(value, index, array) {
  txt += value + "<br>";
}