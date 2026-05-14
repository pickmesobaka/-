const input = document.getElementById("taskInput");
const button = document.getElementById("addButton");
const list = document.getElementById("myList");

function addNewTask() {
  if (input.value.trim() === "") {
    return;
  }

  const listItem = document.createElement("li");
  listItem.textContent = input.value;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Удалить";
  deleteBtn.classList.add("delete-btn");
  listItem.appendChild(deleteBtn);

  const strikeBtn = document.createElement("button");
  strikeBtn.textContent = "Зачеркнуть";
  strikeBtn.classList.add("strike-btn");
  strikeBtn.addEventListener("click", function () {
    listItem.classList.toggle("completed");
  });

  listItem.appendChild(strikeBtn);

  list.appendChild(listItem);
  input.value = "";
}

button.addEventListener("click", addNewTask);

list.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    event.target.parentElement.remove();
  }
});
