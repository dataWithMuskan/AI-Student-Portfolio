// Factorial

function factorial(){

    let num =
    document.getElementById(
        "factorialInput"
    ).value;

    let fact = 1;

    for(let i = 1; i <= num; i++){
        fact = fact * i;
    }

    document.getElementById(
        "factorialResult"
    ).innerHTML =
    "Factorial = " + fact;
}


// Prime Number

function checkPrime(){

    let num =
    document.getElementById(
        "primeInput"
    ).value;

    let prime = true;

    if(num <= 1){
        prime = false;
    }

    for(let i = 2; i < num; i++){

        if(num % i == 0){
            prime = false;
        }
    }

    if(prime){

        document.getElementById(
            "primeResult"
        ).innerHTML =
        num + " is Prime";
    }

    else{

        document.getElementById(
            "primeResult"
        ).innerHTML =
        num + " is Not Prime";
    }

}


// Reverse Number

function reverseNumber(){

    let num =
    document.getElementById(
        "reverseInput"
    ).value;

    let reversed =
    num.toString()
    .split("")
    .reverse()
    .join("");

    document.getElementById(
        "reverseResult"
    ).innerHTML =
    "Reverse = " + reversed;
}


// Fibonacci

function fibonacci(){

    let num =
    document.getElementById(
        "fibonacciInput"
    ).value;

    let a = 0;
    let b = 1;
    let series = "";

    for(let i = 0; i < num; i++){

        series += a + " ";

        let temp = a + b;

        a = b;
        b = temp;
    }

    document.getElementById(
        "fibonacciResult"
    ).innerHTML =
    series;
}


// Form Validation

function validateForm(){

    let name =
    document.getElementById(
        "name"
    ).value;

    let email =
    document.getElementById(
        "email"
    ).value;

    let message =
    document.getElementById(
        "message"
    ).value;

    if(
        name == "" ||
        email == "" ||
        message == ""
    ){

        document.getElementById(
            "messageResult"
        ).innerHTML =
        "Please fill all fields";
    }

    else{

        document.getElementById(
            "messageResult"
        ).innerHTML =
        "Form Submitted Successfully";
    }

}


// Quotes

function loadQuote(){

    let quotes = [

        "Success comes from consistency.",

        "Small progress every day matters.",

        "AI is changing the future.",

        "Keep learning and keep building."

    ];

    let random =
    Math.floor(
        Math.random()
        * quotes.length
    );

    document.getElementById(
        "quoteText"
    ).innerHTML =
    quotes[random];
}