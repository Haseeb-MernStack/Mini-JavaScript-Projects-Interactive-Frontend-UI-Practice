const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const taskText = input.value.trim();

    if (taskText === "") return; // don't add empty tasks

    const li = document.createElement("li");
    li.textContent = taskText;

    // remove task when clicked
    li.addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);
    input.value = ""; // clear input
});
