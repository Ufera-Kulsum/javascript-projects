const tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];
const taskcontainer = document.getElementById("taskcontainer");
const add = document.getElementById("add");
const add_button = document.getElementById("add-button");
const task_input = document.getElementById("task-input");
const p = document.createElement("p");
const box = document.getElementById("box");
const count_task = document.getElementById("count-task");
const complete_task = document.getElementById("complete-task")
const pending_task = document.getElementById("pending-task");
function renderTasks() {
    taskcontainer.innerHTML = "";
    p.innerHTML = ""
    tasks.forEach(task => {
        const view_list = document.createElement("div");
        view_list.classList.add("view-list");
        view_list.innerHTML = `
        <div class="list-item" id="check-${task.id}">
          <input type="checkbox" class="checkbox" data-id="${task.id}" ${task.done ? "checked" : ""}/>
        </div>
        <div class="list-item1" id="title-${task.id}">
          <p style="
${task.done
                ? "text-decoration:line-through;"
                : ""
            }"
>
${task.title}</p>
        </div>
        <div class="list-item">
          <button  id="edit-${task.id}"><i class="fa-solid fa-pen-to-square"></i></button>
        </div>
        <div class="list-item" >
          <button id="delete-${task.id}"><i class="fa-solid fa-x"></i></button>
        </div>
        `
        taskcontainer.appendChild(view_list);
    })

    count();
    complete();
    pending();
}
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}
function count() {
    count_task.innerHTML = `Number of all task: ${tasks.length}`
}
function complete() {
    const c_task = tasks.filter(task => task.done === true);
    complete_task.innerHTML = `Completed task:  ${c_task.length}`
}
function pending() {
    const p_task = tasks.filter(task => task.done === false);
    pending_task.innerHTML = `Pending task:  ${p_task.length}`
}
function deleteTask(id) {
    const r_task = tasks.find(task => task.id === id);
    if (r_task) {
        tasks.splice(tasks.indexOf(r_task), 1);
        saveTasks();
        renderTasks();
        p.innerHTML = "Task deleted successfully!";
        box.appendChild(p);
    }
}

function editTask(id) {
    p.innerHTML = ""

    const existingForm = document.getElementById(`task-input-${id}`);
    if (existingForm) return;
    const e_task = tasks.find(task => task.id === id);
    if (e_task) {
        const edit_task = document.createElement("div");
        edit_task.classList.add("add");
        edit_task.innerHTML = `<div id="add-form">
          <input
            style="width: 90%; padding: 5px"
            type="text"
            id="task-input-${id}"
            value="${e_task.title}"
            placeholder="Edit your task"
          />
        </div>
        <button id="edit1-${id}"><i class="fa-solid fa-circle-plus"></i></button>
      </div>`
        box.appendChild(edit_task);
        const e_btn = document.getElementById(`edit1-${id}`)
        const edited_text = document.getElementById(`task-input-${id}`);
        e_btn.addEventListener("click", () => {
            const updatedtext = edited_text.value.trim()
            if (updatedtext !== "") {
                e_task.title = updatedtext;
                edit_task.remove();
                renderTasks();
                p.innerHTML = "Task Edited Successfully"
                box.append(p);
            }
        })

    }
}
saveTasks();
renderTasks();

add_button.addEventListener("click", () => {
    const newTaskTitle = task_input.value.trim();
    const oldTaskTitle = tasks.find(task => task.title === newTaskTitle)
    if (newTaskTitle === "") {
        alert("Please enter a valid task")
        task_input.value = ""
        return
    };
    if (oldTaskTitle) {
        alert("Task already added")
        task_input.value = ""
        return
    };
    const newTask = {
        id: Date.now(),
        title: newTaskTitle,
        done: false
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();

    task_input.value = "";
});

taskcontainer.addEventListener("click", (event) => {

    if (event.target.classList.contains("checkbox")) {

        const id =
            Number(event.target.dataset.id);

        const task =
            tasks.find(task => task.id === id);

        if (task) {

            task.done =
                event.target.checked;

            saveTasks();
            renderTasks();


        }

        return;
    }

    const btn =
        event.target.closest("button");

    if (!btn) return;

    if (btn.id.startsWith("delete-")) {

        const id =
            Number(btn.id.split("-")[1]);

        deleteTask(id);

    }

    if (btn.id.startsWith("edit-")) {

        const id =
            Number(btn.id.split("-")[1]);

        editTask(id);

    }

});

