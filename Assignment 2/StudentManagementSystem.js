// Student Data

const originalStudents = [
    { id: 101, name: "Aman", marks: 82, course: "Java" },
    { id: 102, name: "Priya", marks: 95, course: "Python" },
    { id: 103, name: "Rahul", marks: 67, course: "Java" },
    { id: 104, name: "Neha", marks: 76, course: "Web" },
    { id: 105, name: "Rohan", marks: 88, course: "Python" }
];

console.log("Original Student Data:");
console.log(originalStudents);


// Task 1 - push()

console.log("\n========== Task 1 : push() ==========");

let students = [...originalStudents];

students.push({
    id: 106,
    name: "Simran",
    marks: 91,
    course: "Java"
});

console.log("Updated Student Array:");
console.log(students);


// Task 2 - pop()

console.log("\n========== Task 2 : pop() ==========");

students = [...originalStudents];

students.push({
    id: 106,
    name: "Simran",
    marks: 91,
    course: "Java"
});

const removedStudent = students.pop();

console.log("Removed Student:");
console.log(removedStudent);


// Task 3 - unshift()

console.log("\n========== Task 3 : unshift() ==========");

students = [...originalStudents];

students.unshift({
    id: 100,
    name: "Ankit",
    marks: 80,
    course: "Web"
});

console.log("Updated Student Array:");
console.log(students);


// Task 4 - shift()

console.log("\n========== Task 4 : shift() ==========");

students = [...originalStudents];

students.unshift({
    id: 100,
    name: "Ankit",
    marks: 80,
    course: "Web"
});

const firstStudent = students.shift();

console.log("Removed Student:");
console.log(firstStudent);


// Task 5 - splice()

console.log("\n========== Task 5 : splice() ==========");

students = [...originalStudents];

const index = students.findIndex(student => student.id === 103);

students.splice(index, 1, {
    id: 107,
    name: "Karan",
    marks: 78,
    course: "Java"
});

console.log("Updated Student Array:");
console.log(students);


// Task 6 - slice()

console.log("\n========== Task 6 : slice() ==========");

students = [...originalStudents];

const firstThreeStudents = students.slice(0, 3);

console.log("First Three Students:");
console.log(firstThreeStudents);


// Task 7 - for...of

console.log("\n========== Task 7 : for...of ==========");

students = [...originalStudents];

for (const student of students) {
    console.log(`${student.name} - ${student.course} - ${student.marks}`);
}


// Task 8 - forEach()

console.log("\n========== Task 8 : forEach() ==========");

students = [...originalStudents];

students.forEach(student => {
    console.log(student.name);
});


// Task 9 - map()

console.log("\n========== Task 9 : map() ==========");

students = [...originalStudents];

const studentNames = students.map(student => student.name);

console.log(studentNames);


// Task 10 - filter()

console.log("\n========== Task 10 : filter() ==========");

students = [...originalStudents];

const topperStudents = students.filter(student => student.marks >= 80);

console.log(topperStudents);


// Task 11 - reduce()

console.log("\n========== Task 11 : reduce() ==========");

students = [...originalStudents];

const totalMarks = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

const averageMarks = totalMarks / students.length;

console.log("Total Marks =", totalMarks);
console.log("Average Marks =", averageMarks);


// Task 12 - sort()

console.log("\n========== Task 12 : sort() ==========");

students = [...originalStudents];

students.sort((a, b) => a.marks - b.marks);

console.log("Ascending Order:");
console.log(students);

students.sort((a, b) => b.marks - a.marks);

console.log("Descending Order:");
console.log(students);