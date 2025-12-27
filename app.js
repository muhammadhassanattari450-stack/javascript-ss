/*********************************
 Part 1: Comparison Operators
*********************************/

var num = 50 ;

if(num > 50){
    console.log("Number is greater than 50")
}else {
    console.log("number is 50 or less than")
}

var age = 17;

if(age > 18){
    console.log("Eligible to vote")
}else {
    console.log("Not Eligible to vote")
}

var passwardstrength = 7;

if(passwardstrength > 8){
    console.log("Strong passward")
}else {
    console.log("Weak Passward")
}

var marksresult = 50 ;


if(marksresult >= 50){
    console.log("Pass")
}else{
    console.log("Fail")
}

var temperature = 30;

if(temperature > 30){
    console.log("Very Hot")
}else{
    console.log("Normal Weather")
}



/*********************************
 Part 2: Grade Calculator
*********************************/

var marks = prompt("Enter Your Marks")

if(marks >= 80){
    console.log("You Got A+")
}else if (marks >= 70 ){
    console.log("You Got A")
}else if(marks >= 60){
    console.log("You Got B")
}else if (marks >= 50){
    console.log("You Got C")
}else if (marks ){
    console.log("You Are Fail !")
}