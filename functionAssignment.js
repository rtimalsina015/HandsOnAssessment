
//Greeting function
const greet = (name) => {
    console.log("Hello, " + name + "!");
};


//Even or odd checker
const checkEvenOdd = (num) => {
    if (num % 2 === 0) {
        console.log(num + " is even.");
    } else {
        console.log(num + " is odd.");
    }
};


//square calculator
const calculateSquare = (num) => {
    console.log("The square of " + num + " is " + (num * num) + ".");
};

//Maximum of two numbers
const findMax = (num1, num2) => {
    if (num1 > num2) {
        console.log("The maximum number is " + num1 + ".");
    } else {
        console.log("The maximum number is " + num2 + ".");
    }
};

greet("Ravin Timalsina");
checkEvenOdd(11);
calculateSquare(5);
findMax(10, 20);
