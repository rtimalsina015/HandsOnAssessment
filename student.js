
let student = {
    name: "Ravin Timalsina",
    age: 20,
    grade: "A",
    city: "Dallas"
};

let favouriteSubjects = ["Math", "Science", "History", "English", "Computer Science"];

console.log("Student Details:");
for (let key in student) {
    console.log(key + ": " + student[key]);
}

console.log("\nFavourite Subjects:");
for (let subject of favouriteSubjects) {
    console.log(subject);
}
