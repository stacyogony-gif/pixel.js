// let list=document.getElementById("list");

// // Create a new element
// let newStudent=document.createElement("li");
// newStudent.textContent="Stacy";

// // Append the new element to the list
// list.appendChild(newStudent);
let students=["John", "Alice", "Bob", "Eve"];
let list=document.getElementById("studentList");

for(let name of students){
    let newStudent=document.createElement("li");
    newStudent.textContent=name;
    list.appendChild(newStudent);
}