import { getTasks } from "./api.js";
import { showTasks } from "./ui.js";
let tasks=[];
async function startApp() {
    try
    {
    const status = document.querySelector("#status");

    status.textContent = "Loading tasks...";

    tasks = await getTasks();

    status.textContent = "";

    showTasks(tasks);
}
    
   catch(error)
{
    const status = document.querySelector("#status");
    status.textContent = "Something went wrong. Please try again.";
}
    
}

startApp();
const list = document.querySelector("#task-list");

list.addEventListener("click", function(event)
{
    const button = event.target;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if(action === "complete")
    {
        tasks.forEach(function(task)
        {
            if(task.id === id)
            {
                task.completed = !task.completed;
            }
        });

        showTasks(tasks);
    }

    if(action === "delete")
    {
        tasks = tasks.filter(function(task)
        {
            return task.id !== id;
        });

        showTasks(tasks);
    }
});
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const message = document.querySelector("#message");

form.addEventListener("submit", function(event)
{
    event.preventDefault();

    const title = input.value.trim();

    if(title === "")
    {
        message.textContent = "Please enter a task!";
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    showTasks(tasks);

    input.value = "";
    message.textContent = "";
});