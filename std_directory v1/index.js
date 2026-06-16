const stds = [
    { name: "Sally", age: 10, course: "python" },
    { name: "max", age: 9, course: "python" },

    { name: "Bob", age: 15, course: "web dev" },
    { name: "max", age: 13, course: "python" },
];
const std_list = document.getElementById("std-list");
const add_std = document.getElementById("add-std");
const remove_std = document.getElementById("remove-std");
const search_std = document.getElementById("search-std");
const s_list = document.getElementById("s-list");
const search_list = document.getElementById("search-list");
//btns

const btn_view = document.getElementById("btn-view");
const btn_add = document.getElementById("btn-add");
const btn_remove = document.getElementById("btn-remove");
const btn_search = document.getElementById("btn-search");
console.log("---------add---------");
//event listeners
//view students
btn_view.addEventListener("click", () => {
    s_list.innerHTML = "";
    stds.forEach(std => {
        const l1 = document.createElement("li");
        l1.innerHTML = `Student name :${std.name}, age:${std.age},course:${std.course}`;
        s_list.appendChild(l1);
    })
})
//Add student:
btn_add.addEventListener('click', () => {
    const name1 = prompt("ENter Student Name")
    const age1 = prompt("Enter student's age");
    const course1 = prompt("enter Student's Course");
    stds.push({ name: name1, age: age1, course: course1 });
    const p = document.createElement("p");
    p.innerHTML = `Student name :${name1}, age:${age1},course:${course1}`;
    add_std.appendChild(p);
})
//remove  student
btn_remove.addEventListener('click', () => {
    const p = document.createElement("p");
    console.log("---------remove---------");
    const r_name = prompt("Enter student name to remove");
    const r_course = prompt("Enter student course to remove");
    const r_std = stds.find(std => std.name === r_name && std.course === r_course);

    if (r_std) {
        stds.splice(stds.indexOf(r_std), 1);
        console.log(stds);
        p.innerHTML = `${r_name} record removed`;
        remove_std.appendChild(p);
    }
    else {
        p.innerHTML = `${r_name} record not found`;
        remove_std.appendChild(p);
    }


})

console.log("---------search---------");
//search student
btn_search.addEventListener('click', () => {
    search_list.innerHTML = "";
    const s_name = prompt("Enter student name to search");


    const a_std = stds.filter(std => std.name === s_name);
    if (a_std.length > 0) {
        a_std.forEach(std => {
            const l1 = document.createElement("li");
            l1.innerHTML = `Record found for ${s_name}-Student name :${std.name}, age:${std.age},course:${std.course}`;
            search_list.appendChild(l1);
        })
    } else {
        const l1 = document.createElement("li");
        l1.innerHTML = `No record found for ${s_name}`;
        search_list.appendChild(l1);
    }
})