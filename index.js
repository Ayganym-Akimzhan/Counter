// it is part 1
let username;

document.getElementById("mybutton").onclick = function () {
  username = document.getElementById("text").value;
  document.getElementById("myh1").textContent = `Hello ${username}`;
};
// it is part 2
const PI = 3.14159;
let radius;
let circumference;

document.getElementById("but2").onclick = function () {
  radius = document.getElementById("text2").value;
  radius = Number(radius);
  circumference = 2 * PI * radius;
  document.getElementById("text3").textContent = ` ${circumference} cm `;
};

// it is part 3

const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const increase = document.getElementById("increase");
const counter = document.getElementById("counter");

let count = 0;
decrease.onclick = function () {
  count--;
  counter.textContent = count;
};
reset.onclick = function () {
  count = 0;
  counter.textContent = count;
};
increase.onclick = function () {
  count++;
  counter.textContent = count;
};

// 8) Math object
/*let x = 5;
let y = 9;
let z = 6;
let max = Math.max(x,y,z);
console.log(max)


const min = 50;
const max = 100;
let randomNum =Math.floor( Math.random()*(max-min)) + min;
console.log(randomNum);*/

// It s part 4

const button4 = document.getElementById("button4");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");
const label4 = document.getElementById("label4");
const label5 = document.getElementById("label5");
const label6 = document.getElementById("label6");

const min = 1;
const max = 9;
let randomNumber1;
let randomNumber2;
let randomNumber3;
let randomNumber4;
let randomNumber5;
let randomNumber6;

button4.onclick = function () {
  //1
  randomNumber1 = Math.floor(Math.random() * max) + min;
  label1.textContent = randomNumber1;
  //2
  randomNumber2 = Math.floor(Math.random() * max) + min;
  label2.textContent = randomNumber2;
  //3
  randomNumber3 = Math.floor(Math.random() * max) + min;
  label3.textContent = randomNumber3;
  //4
  randomNumber4 = Math.floor(Math.random() * max) + min;
  label4.textContent = randomNumber4;
  //5
  randomNumber5 = Math.floor(Math.random() * max) + min;
  label5.textContent = randomNumber5;
  //6
  randomNumber6 = Math.floor(Math.random() * max) + min;
  label6.textContent = randomNumber6;
};

//  10) IF  Conditional statements
/* let age = 16;
let studentCard  = true;
if (age >= 16){
     console.log("Show me yours student card !  ");
     if (studentCard){
          console.log("Ok. You can enter")
     }
     else{
          console.log("No you can't enter . You aren't student of JIHC !")
     }
}
else{
     console.log(" You are NOT a student!")
}
*/

// It is part 5

const ageInput = document.getElementById("ageInput");
const ageButton = document.getElementById("ageButton");
const ageResult = document.getElementById("ageResult");

let age;

ageButton.onclick = function () {
  age = ageInput.value;
  age = Number(age);

  if (age >= 100) {
    ageResult.textContent = ` You are  TOO Old to enter the site`;
  } else if (age == 0) {
    ageResult.textContent = ` You can't enter the site .You were just born`;
  } else if (age >= 18) {
    ageResult.textContent = `Yes. You can enter!`;
  } else if (age < 0) {
    ageResult.textContent = ` Your age can't be below 0`;
  } else {
    ageResult.textContent = ` You must be 18+ to enter the site!`;
  }
};

// It is part 6
//  11) Checked property

const mycheckbox = document.getElementById("mycheckbox");
const visabtn = document.getElementById("visabtn");
const kaspibtn = document.getElementById("kaspibtn");
const paypalbtn = document.getElementById("halykbtn");
const subButton = document.getElementById("subButton");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

subButton.onclick = function () {
  if (mycheckbox.checked) {
    subResult.textContent = ` You've accepted 🍪 !`;
  } else {
    subResult.textContent = ` You are NOT accepted  🍪!`;
  }
  if (visabtn.checked) {
    paymentResult.textContent = ` You are paying with Visa !`;
  } else if (kaspibtn.checked) {
    paymentResult.textContent = ` You are paying with Kaspi bank !`;
  } else if (halykbtn.checked) {
    paymentResult.textContent = ` You are paying with  Halyk bank !`;
  } else {
    paymentResult.textContent = ` You  should select your payment!`;
  }
};

//  12) Ternaty operator condition ? if it's true : if it's false

/*let yourAge = 13;
let message = yourAge >= 18 ? "You are an adult ":"You are a child";
console.log(message);

let time = 10;
let greeting = time < 12 ? "Good Morning!" : " Good afternoon !";
console.log(greeting)

let money = 135;
let discount = money >100 ? 10 : 0;
console.log( `Your  total is $${ money - money * (discount / 100)}`) */

//  13) Switches

/*let textScore = 60;
let mark;

switch (true) {
  case textScore >= 90:
    mark = " Your mark is A";
    break;
  case textScore >= 80:
    mark = "Your mark is B";
    break;
  case textScore >= 70:
    mark = "Your mark is C";
    break;
  case textScore >= 60:
    mark = "Your mark is D";
    break;
  default:
    mark = " Your mark is F";

}
console.log(mark);
*/

//  14) String methods

/* let text = "Money Lemon";
console.log(text.charAt(0)) // it shows letter
console.log(text.indexOf("y")) // it shows the number of letter
console.log(text.length)
console.log(text.trim()) // remove the white space
console.log(text.toUpperCase())
console.log(text.toLowerCase())

let result = text.startsWith('M') ? 'Your text should not starts with " M "' : text;
console.log(result)// same with include  

let result1 = text.endsWith("n") ? 'Your text  should not starts with " n "' : 'it is okay';
console.log(result1);



let phone = "123-456-789";
console.log( phone.replaceAll("-"," + ") , `= 1368 `)

let num = '123456';
console.log( num.padStart (20,'0'));
console.log(num.padEnd(29,'0')); 
*/

//15) String slicing = creating substring from another portion of string

/*const fullName = "Aiganym Akimzhan";
let Name = fullName.slice(0,7);
let surname = fullName.slice(8,16);
let lastChar = fullName.slice(-1);
let firstName = fullName.slice(0,fullName.indexOf(' '));
let lastName = fullName.slice(fullName.indexOf(' ')+1);



console.log(Name);
console.log(surname);
console.log(lastChar);
console.log(firstName);
console.log(lastName);*/

// 16) Method chaining - calling one method after another in one continus line of code

/*
let UserName = window.prompt('Enter your username here:');

UserName = UserName.trim().charAt(0).toLocaleUpperCase() + UserName.trim().slice(1).toLocaleLowerCase();
console.log(UserName);*/

//                      (17) Logical Operators
//  AND = &&
// OR = ||
// NOT = !

/*let temp = -5;
if(temp > 0 &&  temp <=30) {
  console.log('GOOOD')

}
else{
  console.log('BAD')
}*/

// it is part 7
const inputTemp = document.getElementById("inputTemp");
const weatherH3 = document.getElementById("weatherH3");
const btnWeather = document.getElementById("btnWeather");

btnWeather.onclick = function () {
  temp = inputTemp.value;
  temp = Number(temp);

  if (temp > 0 && temp <= 30) {
    weatherH3.textContent = ` The temperature is ${temp} ° C . It is good !`;
  } else if (temp < 0) {
    weatherH3.textContent = ` The temperature is ${temp} ° C . It's very cold  !`;
  } else if (temp > 30) {
    weatherH3.textContent = ` The temperature is ${temp}  °C . It's very hot !`;
  }
};

//                       (18) Strict equality
//    = assignmet operator
//    ==  comparison operator (compare if values are equal)
//    === strict equality (compare if values & datatype are equal )
//    != inequality opaerator

/*let a = 123
if (a === '123' ){
  console.log('YOU ARE RIGHT !')
}
else{
   console.log(' You are NOT right !')
}*/

// 19) WHILE LOOP - repeat some code while  the condition is true

/*let name;
do {
  name = window.prompt(`Enter your name :`);
} while (name === "" || name === null);

console.log(` Hello ${name} !`);
*/

let loggedIn = false;
let USERNAME;
let password;
const loginBut = document.getElementById("loginBut");
const logH3 = document.getElementById("logH3");

loginBut.onclick = function () {
  do {
    USERNAME = window.prompt(`Enter your username :`);
    password = window.prompt(`Enter your password :
    `);

    if (USERNAME === "AAA" && password === "123456") {
      loggedIn = true;
      logH3.textContent = `You are logged in 🥳 ! `;
    } else {
      logH3.textContent = `Invalid credentials . PLease try again! `;
    }
  } while (!loggedIn);
};

//                          (20)  FOR loop
/*
for (let i = 0 ; i <=20;i++){ 

  if (i == 15){
    continue;
  }
  else{
    console.log(i)
  }
}*/

//  It is part 8

const minnum = 1;
const maxnum = 100;
const guessButton = document.getElementById("guessButton");
const guessH3 = document.getElementById("guessH3");

let answer = Math.floor(Math.random() * (maxnum - minnum + 1) + minnum);

let attempts = 0;
let guess;
let running = true;

guessButton.onclick = function () {
  guessH3.textContent = "It is a number guessing game !";
  while (running) {
    guess = window.prompt(` Enter a number between ${minnum} and ${maxnum}`);
    guess = Number(guess);
    if (isNaN(guess)) {
      window.alert("Please enter a valid number !");
    } else if (guess < minnum || maxnum < guess) {
      window.alert(" Please enter a valid  number !");
    } else {
      attempts++;
      if (guess < answer) {
        window.alert("TOO  LOW ! Try again !");
      } else if (guess > answer) {
        window.alert("TOO  HIGH ! Try again !");
      } else {
        running = false;
        window.alert(
          `CORRECT ! 🥳🥳🥳 The answer was "${answer} "! It took you ${attempts} attempts ! `
        );
        running = false;
      }
    }
  }
};

//                             (22) Function

/*function happybirthday(name,age){
  console.log('Happy birthday to you !');
  console.log('Happy birthday to you !');
  console.log(`Happy birtday dear ${name} !`);
  console.log(`You are ${age} years old !`)
}

happybirthday('Aiganym',16);
happybirthday('Alina',15);
happybirthday('Adilet',17);

function add(x,y){
  return x- y;
}
console.log(add(7,3));

function isEven(number){
  return number % 2 == 0 ? "The number is even " : " The number is odd";
}
console.log(isEven(8));


function isValidEmail(email){
  return email.includes("@") ? true : false;
}
console.log(isValidEmail("AIganym.com"));
console.log(isValidEmail("Aiganym@email..com"));

function JIHC_student(adress){
  return adress.includes("JIHC") ? "You are a JIHC student ! " : "You are  NOT a JIHC student !" 
}
console.log(JIHC_student( "Aiganym.JIHC"));
console.log(JIHC_student( "Aiganym "));
console.log(JIHC_student( "oooooo .JIHC"));*/

// it is part 9

const textbox = document.getElementById("textbox");
const toFahrengeit = document.getElementById("toFahrengeit");
const toCelsius = document.getElementById("toCelsius");
const BUTTON = document.getElementById("BUTTON");
const result = document.getElementById("result");
let temp;

function convert() {
  if (toFahrengeit.checked) {
    temp = Number(textbox.value);
    temp = (temp * 9) / 5 + 32;
    result.textContent = temp.toFixed(1) + " °F";
  } else if (toCelsius.checked) {
    temp = Number(textbox.value);
    temp = (temp - 32) * (5 / 9);
    result.textContent = temp.toFixed(1) + " °C";
  } else {
    result.textContent = " Select a unit !";
  }
}
//                           (25)array
//let things = ["table", "lamp", "curtains", "bag", "cactus"];

// things.sort().reverse();
// console.log(things);

/*for (let thing of things) {
  console.log(thing);
}

//or this code 
for (let i =0 ; i<things.length;i++){
  console.log(things[i]);
}


console.log('then reverse order : ');
for (let i=things.length -1 ; i>=0; i--){
console.log(things[i]);

}*/
//                         (26) Spread Operator

/*let myname = 'Aiganym';
let letter =[...myname].join('-');
console.log(letter)


function combineStrings(...strings){
  return strings.join(' ');
z
}

const a = combineStrings("spongebob","spider man ","tanos","Hulk ");

console.log(a);
 
*/

// it is part 10

function rollDice() {
  const diceInput = document.getElementById("diceInput").value;
  const diceResult = document.getElementById("diceResult");
  const diceImages = document.getElementById("diceImages");
  const values = [];
  const images = [];
  for (let i = 0; i < diceInput; i++) {
    const value = Math.floor(Math.random() * 6) + 1;
    values.push(value);
    images.push(`<img src="dice/${value}.png" alt="Dice ${value}">`);
  }
  diceResult.textContent = `dice:${values.join(", ")}`;
  diceImages.innerHTML = images.join(" ");
}

//                      (30) callback- a function that is passed
//                          as an argument to another function

hello(leave);

function hello(callback) {
  console.log("Hello !");
  callback();
}

function leave() {
  console.log("Leave !");
}
function goodbye() {
  console.log("Goodbye !");
}

/*sum(displayPage,1,2);

function sum(callback,x,y){
  let result = x + y ;
  callback(result);

}
function displayConsole(result){
  console.log(result);
}
function displayPage(result){
  document.getElementById('h11').textContent = result;
}
  */

//                           (31)forEach() function
/*
let numbers = [6, 7, 8, 9, 10];

numbers.forEach(square);
numbers.forEach(display);

function double(element, index, array) {
  array[index] = element * 2;
}

function square(element, index, array) {
  array[index] = Math.pow(element, 2);
}

function display(element) {
  console.log(element);
}

let vegetables = ["potato", "cucumber", "carrot", "lettuce", "tomato"];

//vegetables.forEach(UpperCase);
//vegetables.forEach(lowercase);
vegetables.forEach(capitalize);
vegetables.forEach(display);

function UpperCase(element, index, array) {
  array[index] = element.toUpperCase();
}

function lowercase(element, index, array) {
  array[index] = element.toLower;
}
function capitalize(element, index, array) {
  array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function display(element) {
  console.log(element);
}
*/

//             (32) Map()= accepts a callback nd applies  that to each
//                      element of an array , then return a new array
//                      making numbers square or cube using map method

/*
const numberss = [1, 2, 3, 4, 5];
const squares = numberss.map(square);
const cubes = numberss.map(cube); 
console.log(squares);
console.log(cubes);

function square(element) {
  return Math.pow(element, 2);
}
function cube(element) {
  return Math.pow(element, 3);
}

// make superheroes all Uppercase using map method
const superheroes = [
  "Iron Man",
  "Batman",
  "Spider-Man",
  "Deadpool",
  "Supergirl",
];
const superheroesUpper = superheroes.map(UpperCase2);
console.log(superheroesUpper);

function UpperCase2(element) {
  return element.toUpperCase();
}

// format dates using map method
const dates = ["2009-14-05", "2023-02-06", "2022-31-12", "2015-09-11"];

function formatDates(element) {
  // first you write this part
  const parts = element.split("-");
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}
const formattedDates = dates.map(formatDates); // then you write this part
console.log(formattedDates);
*/

//                          (33)  Filter() method
/*
// Example 1
let number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let Evennumbers = number.filter(isEven);
console.log(`Even numbers are : ${Evennumbers}`);
let Oddnumbers = number.filter(isOdd);
console.log(`Odd numbers are : ${Oddnumbers}`);

function isEven(element) {
  return element % 2 === 0;
}

function isOdd(element) {
  return element % 2 !== 0;
}
// Example 2

let avatarCharacters = [
  "Neytiri",
  "Jake Sully",
  "Trudy",
  "Neteyam",
  "Loak",
  "Kiri",
  "Tuk",
  "Grace",
  "Tsureia",
  "Moat",
  "Rotxo",
];

let ShortWords = avatarCharacters.filter(getShortWords);
console.log(ShortWords);

function getShortWords(element) {
  return element.length <= 6;
}
*/

//                             (34) reduce method
/*
//Example 1
const prices = [10, 15, 20, 25, 30, 35];
const totalPrice = prices.reduce(sum);
console.log(`Total price is : $ ${totalPrice.toFixed(2)}`);

function sum(previousElement, nextElement) {
  return previousElement + nextElement;
}

//Example 2
const speed = [20, 40, 25, 60, 15, 90, 105, 80];
const maximumSpeed = speed.reduce(getMax);
console.log(`Maximum speed is : ${maximumSpeed} m/s`);

function getMax(previousElement, nextElement) {
  return Math.max(previousElement, nextElement);
}
*/

//              (35)Function Declaration = define a reusable block of code
//                           that performs a specific task

// function expressions = a way to define functions as
//                       values or variables
/*
setTimeout(function () {
  console.log("Hello !");
}, 3000); // after 3 seconds it gives us hello!

//Example 1
const nn = [1, 2, 3, 4, 5]; // We have this list of numbers

const nSquare = nn.map(function (element) {
  return Math.pow(element, 2);
});
console.log(nSquare);
// одноразовый function-dar жазу ушин керек

console.log(
  `Cubed numbers are ; ${(Cubes = nn.map(function (element) {
    return Math.pow(element, 3);
  }))}`
);
console.log(
  `Fourt pow of numbers are : ${(Rec = nn.map(function (element) {
    return Math.pow(element, 4);
  }))}`
); // It's a little bit complicated code . Never give uo !

const EvenNumbs = nn.filter(function (element) {
  return element % 2 === 0;
});

console.log(`Even cubed numbers are : ${EvenNumbs}`); // We filtered the even numbs

const totalNumbers = nn.reduce(function (previousElement, nextElement) {
  return previousElement + nextElement;
});

console.log(`Total number is : ${totalNumbers}`);
*/

//                   (36) Arrow - a concise way to write
//                   function expressions good for simple
//           functions that you use only once (parameters) => some code
/*
// Example 1
const hello2 = (name, age) => {
  console.log(` Hello , ${name} !`);
  console.log("You are  genius !");
  console.log(`Btw you are only ${age} years old !`);
};
hello2("Aiganym", 16);

// Example 2
const digits = [10, 11, 12, 13, 14, 15, 16];
const SquareDigits = digits.map((element) => Math.pow(element, 2));
const cubeDigits = digits.map((element) => Math.pow(element, 3));
const digitEven = digits.filter((element) => element % 2 === 0);
const digitOdd = digits.filter((element) => element % 2 !== 0);

console.log(digitEven);

// Example 3
const animals = [
  "Lion",
  "Tiger",
  "Cheetah",
  "Leopard",
  "Caracal",
  "Cougar",
  "Jaguar",
];
const longNames = animals.filter((element) => element.length >= 6);
const LowercaseAnimals = animals.map((element) => element.toLowerCase());
console.log(`Here are long cat names : ${longNames}`);
console.log(`Here are names of cats at lowercase : ${LowercaseAnimals}`);
*/

//                (37)object = A collection of related propertiesi
//                    and/or methods
//                   object = {key:value, function ( )}
/*
const person1 = {
  firsName: "Peter",
  lastName: "Parker",
  age: 17,
  isHero: true,
  sayHello: function () {
    console.log(" Hi Harry !");
  },
   word: () => console.log('With great power comes great responsibility !')
};
const person2 = {
  firsName: "Harry",
  lastName: "Osborn",
  age: 18,
  isHero: false,
  sayHello: function () {
    console.log(" Hey Peter ...");
  },
  angry : () => console.log("It's your fault !")
};

console.log(person1.firsName);
console.log(person1.lastName);
console.log(person2.firsName);
console.log(person2.lastName);
console.log(person2.age);

person1.sayHello();
person2.sayHello();
person1.word();
person2.angry();
*/

//            (38) This : person.name = this.name
/*
const person1 ={
  name:'Aiganym',
  word:"Never give up !",
  sayhello: function(){
    console.log(`Hi ! My name is ${this.name} `)
  },
  said: function(){
   console.log(`She always says this : ${this.word} `)
  }
}

person1.sayhello();
person1.said();
*/

//.                   (39)Constructor - it helps to creat one template by which
//                         you can give and use  features
/*
function Car(make, model, year, color, speed, weight) {
  (this.make = make),
    (this.model = model),
    (this.year = year),
    (this.color = color),
    (this.speed = speed),
    (this.weight = weight),
    (this.drive = function () {
      console.log(`You are driving ${this.model} !`);
    }),
    (this.carspeed = function () {
      console.log(`Your cars speed is ${this.speed} km/h `);
    });
  this.itsweight = function () {
    console.log(` Our ${this.model} weights ${weight} kg`);
  };
}

const car1 = new Car("Ford", "Mustang", "2023", "red", 23, 250);
const car2 = new Car("Chevrolet", "camaro", "2025", "blue", 35, 280);

console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);
car1.drive();
car1.carspeed();
car1.itsweight();

console.log(car2.make);
console.log(car2.model);
console.log(car2.year);
console.log(car2.color);
car2.drive();
car2.carspeed();
car2.itsweight();
*/

//             (40)Classes - (ES6 feature) provides a more structured and cleaner
//                 way to work with objects compared to traditional
//                 constructor functions ex. static keyword, encapsulation, inheritance

class Product {
  constructor(name, price, material, color) {
    (this.name = name),
      (this.price = price),
      (this.material = material),
      (this.color = color);
  }

  displayProduct() {
    console.log(`Product : ${this.name}`);
    console.log(`Price : $${this.price}`);
  }
  displayFeatures() {
    console.log(`Its material is ${this.material}`);
    console.log(` And Its color is ${this.color}`);
  }
}

const product1 = new Product("Converse", 34.5, "Leather", "white");
const product2 = new Product("Jordabe", 45.2, "Suede", "red");
product1.displayProduct();
product1.displayFeatures();

product2.displayProduct();
product2.displayFeatures();
