export function showTasks(tasks)
{
    const list= document.querySelector("#task-list");
    const count=document.querySelector("#task-count");
    list.innerHTML="";
    if(tasks.length === 0)
{
    list.textContent = "No tasks available!";
}
    let completed=0;
    tasks.forEach(function(task)
{
   const li=document.createElement("li");
   const span=document.createElement("span");
   span.textContent= task.title;
   if(task.completed)
   {
    span.style.textDecoration="line-through";
    completed++;
   }

   const completeBtn=document.createElement("button");
   completeBtn.textContent=task.completed? "Undo":"Complete";
   completeBtn.dataset.id=task.id;
   completeBtn.dataset.action="complete";
   const deleteBtn=document.createElement("button");
   deleteBtn.dataset.id=task.id;
   deleteBtn.dataset.action="delete";
   deleteBtn.textContent="Delete";
li.appendChild(span);
li.appendChild(completeBtn);
li.appendChild(deleteBtn);
   list.appendChild(li);
    
});
count.textContent=completed +" of " + tasks.length + " Task Completed ";
}