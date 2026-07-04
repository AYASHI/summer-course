// 1- How to define functions in JavaScript
function greeting (name) {
    return "Hello, " + name ;
}

// run function
console.log(greeting("Ganna"))
console.log(greeting("Farid"))


// 2 - Arrow Functions
var arrowFunc =  (name) => "I am inside the arrow function: Hello, " + name ;
console.log(arrowFunc("Ganna"))
console.log(arrowFunc("Farid"))

// 3 - Template Literals

// const name = "Farid";
// const age = 17;
// const location = "Monofiya";
// const work = "Student";



// I am Ganna and I am 20 years old;
// const message = `I am ${name} and I am ${age} years old;`;

// console.log(message);

// 4- Objects in JavaScript
const person1 = {
    name: "Farid",
    age: 17,
    location: "Monofiya",
    work: "Student"
};

const person2 = {
    name: "Ganna",
    age: 20,
    location: "Monofiya",
    work: "Student"
};
// 5- Destructuring in Javascript
const {name, age, work} = person1;

// console.log(person1, person2);

// I am Farid and I am 17 years old; I live in Monofiya and I work as a Student;
const message2 = `I am ${person1.name} and I am ${person1.age} years old, i am from ${person1.location} and i am ${person1.work}, and i am ${person2.name}`;
const message3 = `I am ${name} and I am ${age} years old and i am a ${work}`;

console.log(message2)
console.log(message3)

// 6 - arrays // each array has an index starts from 0
const skills = ["HTML", "CSS", "JAVA"]
const ganaArray = [[1, 3, 4], [[4], [1] , [7, 8, 9]], [100, 200, 300]]
console.log(skills[1])
console.log(ganaArray[1][0][0])

// 7 - Spread operator

const faridArray = [...skills, "Javascript"]
const ahmadArray = [...faridArray, "C++"]
const gannaArray = [...ahmadArray, "C++ OOP"]

console.log(faridArray)
console.log(ahmadArray)
console.log(gannaArray)

// 8 - map()
const numbers = [1, 2, 3, 4, 5 ,6]

// 2 , 4, 6, 8 Ganna answer
// console.log(numbers[0] * 2, numbers[1] * 2, numbers[2] * 2, numbers[3] * 2)
console.log(numbers)


var arrowFunc =  (name) => "I am inside the arrow function: Hello, " + name ;
var arrowDoubleFunc =  (number) =>  number * 2 ;


const doubleNumbers = numbers.map(arrowDoubleFunc)

console.log(numbers.map(arrowDoubleFunc))

// 9 - filter()

var arrowFilterFunc =  (number) =>  number > 10 ;


const filteredArray = numbers.map(arrowDoubleFunc).filter(arrowFilterFunc)

const xyz = numbers.map(arrowDoubleFunc).filter(arrowFilterFunc).map(arrowDoubleFunc)

console.log(filteredArray)
console.log(xyz)


// 120 * 7 * 8 * 10



// var arrow3 =  (number) =>  number % 3 == 0 ;

// const filteredArray = numbers.map(arrowDoubleFunc).filter(arrowFilterFunc).filter(arrow3)

// console.log(filteredArray)
