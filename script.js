function addTask() {
  var input = document.getElementById("task");
  var taskText = input.value.trim();

  if (taskText === "") return;

  var li = document.createElement("li");


  var check_box = document.createElement("input");
  check_box.type = "checkbox";
  check_box.className = "check";
  check_box.style.marginLeft = "-60px";
  li.appendChild(check_box);

  var div = document.createElement("div");
  div.textContent = taskText;
  div.style.marginLeft = "-60px"
  div.style.display = "inline";
  li.appendChild(div);

  var delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.style.marginLeft = "10px";
  li.appendChild(delBtn);

  delBtn.onclick = () => li.remove();

  
  check_box.addEventListener("change", function () {
    li.classList.toggle("completed");
    delBtn.disabled = this.checked; 
  });

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

// Add task when Enter is pressed
document.querySelector("input").addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});
