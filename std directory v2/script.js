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

//forms
const add_form = document.getElementById("add-form");
const remove_form = document.getElementById("remove-form");
const search_form = document.getElementById("search-form");
console.log("---------add---------");
function viewstd() {
    s_list.innerHTML = ""
    stds.forEach(std => {
        const l1 = document.createElement("li");
        l1.innerHTML = `Student name :${std.name} <br> age:${std.age} <br>course:${std.course}`;
        l1.classList.add('list-item')
        s_list.appendChild(l1);

    })

}
viewstd()

//Add student:
add_form.addEventListener('submit', (event) => {
    event.preventDefault();
    const add = {
        name: document.getElementById("a-name").value,
        age: document.getElementById("a-age").value,
        course: document.getElementById("a-course").value
    }
    stds.push(add);
    alert("Record Added")
    add_form.reset();

    viewstd()

})
//remove  student
remove_form.addEventListener('submit', (event) => {
    event.preventDefault();
    const r_name = document.getElementById("r-name").value;
    const r_course = document.getElementById("r-course").value;
    const r_std = stds.find(std => std.name.toLowercase() === r_name && std.course.toLowercase() === r_course);

    if (r_std) {
        stds.splice(stds.indexOf(r_std), 1);
        console.log(stds);
        alert(`${r_name} record removed`);

        viewstd();
    }
    else {
        alert(`${r_name} record not found`);
    }


})

console.log("---------search---------");
//search student
search_form.addEventListener('submit', (event) => {
    c
    event.preventDefault();
    search_list.innerHTML = "";
    const s_name = document.getElementById("s-name").value;
    const a_std = stds.filter(std => std.name === s_name.toLowercase());
    if (a_std.length > 0) {

        alert(`Search results for ${s_name}:`);
        search_list.innerHTML = ""


        a_std.forEach(std => {
            const l1 = document.createElement("li");
            l1.innerHTML = `Student name :${std.name}<br>  age:${std.age}<br>    course:${std.course}`;
            l1.classList.add("list-item")
            search_list.appendChild(l1);

        })

        viewstd()
    } else {
        const l1 = document.createElement("li");
        l1.innerHTML = `No record found for ${s_name}`;
        l1.classList.add("list-item")
        search_list.appendChild(l1);

    }

})