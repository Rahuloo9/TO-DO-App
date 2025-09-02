function addTask() {
  const input = document.getElementById('inputText');
  const taskList = document.getElementById('taskList');

  const text = input.value.trim();

  if (!text) {
    
    alert("Enter Your Task ")
  }
  
  const task = document.createElement('li');
  task.textContent = text + " ";
  taskList.appendChild(task);

  deleteTask(task);
  input.value = "";
}

function deleteTask(task) {
  const deleteBtn = document.createElement('button');
  deleteBtn.type = "button";
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = function () {
    task.remove();
  };
  task.appendChild(deleteBtn);
}
