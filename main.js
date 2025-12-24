const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

/* EVENT HANDLING */
form.addEventListener("submit", function(e){
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value;

  /* INPUT VALIDATION */
  if(task === "" || date === ""){
    alert("Please fill all fields");
    return;
  }

  addTask(task, date);

  taskInput.value = "";
  dateInput.value = "";
});

/* DOM MANIPULATION */
function addTask(task, date){
  const taskDiv = document.createElement("div");
  taskDiv.className = "task";

  taskDiv.innerHTML = `
    <input type="checkbox">
    <span>${task}<br><small>${date}</small></span>
    <button class="delete">✖</button>
  `;

  /* Mark Done */
  taskDiv.querySelector("input").addEventListener("change", function(){
    taskDiv.classList.toggle("done");
  });

  /* Delete */
  taskDiv.querySelector(".delete").addEventListener("click", function(){
    taskDiv.remove();
  });

  taskList.appendChild(taskDiv);
}
