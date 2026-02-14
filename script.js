function addTask() {

    let text = taskInput.value.trim();
    let date = taskDate.value;
    if (!text) return;

    let li = document.createElement("li");

    let check = document.createElement("input");
    check.type = "checkbox";

    let span = document.createElement("span");
    span.innerText = text + (date ? " (" + date + ")" : "");

    check.onclick = () => span.classList.toggle("done");

    let edit = document.createElement("button");
    edit.innerText = "Edit";
    edit.onclick = () => {
        let newTask = prompt("Edit task", span.innerText);
        if (newTask) span.innerText = newTask;
    };

    let del = document.createElement("button");
    del.innerText = "Delete";
    del.onclick = () => li.remove();

    li.append(check, span, edit, del);
    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}