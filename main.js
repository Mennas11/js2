// ==================================================
// 1. Ask the user to enter their name
// ==================================================

let studentName = prompt("Enter your name:");



// ==================================================
// 2. Ask the user to enter their age
// ==================================================

let studentAge = prompt("Enter your age:");



// ==================================================
// 3. Ask the user to enter their grade
// ==================================================

let studentGrade = prompt("Enter your grade:");



// ==================================================
// 4. Ask the user to enter their total marks
// ==================================================

let totalMarks = prompt("Enter your total marks out of 100:");



// ==================================================
// 5. Convert age and total marks into numbers
// ==================================================

// prompt() always gives us a String.
// We use Number() to convert the value into a number.

studentAge = Number(studentAge);
totalMarks = Number(totalMarks);



// ==================================================
// 6. Calculate the student's age after 5 years
// ==================================================

let ageAfter5Years = studentAge + 5;



// ==================================================
// 7. Calculate the remaining marks needed to get 100
// ==================================================

let remainingMarks = 100 - totalMarks;



// ==================================================
// 8. Check whether the student is under 18
//    or 18 or older
// ==================================================

let ageStatus;

if (studentAge < 18) {
    ageStatus = "You are under 18.";
} else {
    ageStatus = "You are 18 or older.";
}



// ==================================================
// 9. If the student is 18 or older,
//    check whether they passed or failed
// ==================================================

let status;

if (studentAge >= 18) {

    if (totalMarks >= 50) {
        status = "Passed";
    } else {
        status = "Failed";
    }

} else {

    // If the student is under 18,
    status = "You are under 18.";

}



// ==================================================
// 10. If the student is under 18,
//     display "You are under 18."
// ==================================================

// We already handled this condition above,
// but here we can check it directly.

if (studentAge < 18) {
    console.log("You are under 18.");
}



// ==================================================
// 11. Give the student a performance level
//     according to their marks
// ==================================================

let performance;

if (totalMarks >= 90 && totalMarks <= 100) {

    performance = "Excellent";

} else if (totalMarks >= 75 && totalMarks <= 89) {

    performance = "Very Good";

} else if (totalMarks >= 50 && totalMarks <= 74) {

    performance = "Good";

} else {

    performance = "Fail";

}



// ==================================================
// 12. Create a message containing the student's information
// ==================================================

let studentInformation =

    "Student Name: " + studentName + "\n" +
    "Age: " + studentAge + "\n" +
    "Grade: " + studentGrade + "\n" +
    "Age after 5 years: " + ageAfter5Years + "\n" +
    "Marks: " + totalMarks + "\n" +
    "Remaining Marks: " + remainingMarks + "\n" +
    "Status: " + status + "\n" +
    "Performance: " + performance;



// Display the student's information

alert(studentInformation);



// ==================================================
// 13. Check whether:
//     Age is between 18 and 60
//     AND marks are 50 or more
// ==================================================

if (studentAge >= 18 && studentAge <= 60 && totalMarks >= 50) {

    console.log("The student is between 18 and 60 and has passed.");

}



// ==================================================
// 14. Check whether:
//     Student is under 18
//     OR marks are less than 50
// ==================================================

if (studentAge < 18 || totalMarks < 50) {

    console.log("The student is either under 18 or has marks less than 50.");

}



// ==================================================
// 15. Ask the user to choose a student type
// ==================================================

let studentType = prompt(
    "Choose student type:\n" +
    "1 → Regular Student\n" +
    "2 → ITI Student\n" +
    "3 → University Student"
);



// Convert the student's choice from String to Number

studentType = Number(studentType);



// Check the selected student type

if (studentType === 1) {

    console.log("Regular Student");

} else if (studentType === 2) {

    console.log("ITI Student");

} else if (studentType === 3) {

    console.log("University Student");

} else {

    console.log("Invalid Student Type");

}