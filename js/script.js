// Grading System Code Start

let marks = 98

if (marks < 0 || marks > 100) {
    console.log("Your marks is invlid.");
}

else if (marks >= 33 && marks <= 39) {
    console.log("Your grade is D with a score of" + " " + marks + "%" + ".");
}

else if (marks >= 40 && marks <= 49) {
    console.log("Your grade is C with a score of" + " " + marks + "%" +  ".");
}

else if (marks >= 50 && marks <= 59) {
    console.log("Your grade is B with a score of" + " " + marks + "%" +  ".");
}

else if (marks >= 60 && marks <= 69) {
    console.log("Your grade is A- with a score of" + " " + marks + "%" +  ".");
}

else if (marks >= 70 && marks <= 79) {
    console.log("Your grade is A with a score of" + " " + marks + "%" +  ".");
}

else if (marks >= 80 && marks <= 100) {
    console.log("Your grade is A+ with a score of" + " " + marks + "%" + ".");
}

else {
    console.log("You have failed the exam & got an F Grade with a score of" + " " + marks + "%" + ".");
}

// Grading System Code End


// ==================================================

console.log(" ")

// ==================================================


// Matrimony System Code Start

// Input Field Start

let gender = "Male"
let age = "25"
let income = "200000 BDT"
let area = "Dhaka"

// Input Field End

if (gender == "Male") {

    if (age > 20) {

        if (age < 27) {

            if (income >= "100000 BDT") {

                if (area == "Dhaka") {
                    console.log("Oh! My God. Congratulations! You're eligible to get married. Wishing you a beautiful wife from looks to mind with a kind heart.");
                }

                else {
                    console.log("Your living place has not met her.");
                }
            }

            else {
                console.log("Your income is lower than required.");
            }
        }

        else {
            console.log("You're overage & extra eligible to get married. Sorry!");

        }
    }

    else {
        console.log("You're underage & not eligible to get married.");
    }
}

else {
    console.log("We're not looking for an alien.");
}

// Matrimony System Code End

// ==================================================

// AOS JS Start

AOS.init();

// AOS JS End