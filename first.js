let studentName = prompt("Enter student name");

let marks = Number(prompt("Enter your marks"));

console.log("Student Name:", studentName);
console.log("Your Marks:", marks);

if(marks >= 90){
    console.log("Grade A+ 🌟");
}
else if(marks >= 80){
    console.log("Grade A");
}
else if(marks >= 70){
    console.log("Grade B");
}
else if(marks >= 60){
    console.log("Grade C");
}
else if(marks >= 40){
    console.log("Grade D");
}
else{
    console.log("Fail");
}