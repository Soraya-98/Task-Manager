let todos = [];
let editIndex = -1;

//load saved data
let saved = localStorage.getItem("todos");
if(saved){
  todos = JSON.parse(saved);
  render();
  
}

function saveData(){
  localStorage.setItem("todos", JSON.stringify(todos));

}

function addTodo(){
  let input = document.getElementById("input");
  let value = input.value.trim();


  if(value === "")
    return;
  if(editIndex === -1){
    if(!todos.includes(value)){
      todos.push({text: value, done: false});
    }

  } else {
    todos[editIndex] = value;
    editIndex = -1;

  }

  input.value = "";
  saveData();
render();
}

function editTodo(index){
  let input = document.getElementById("input");
  input.value = todos[index];
  editIndex = index;
}

function deleteTodo (index){
  let newArr = [];

  for (let i = 0; i <todos.length; i++){
    if(i !==index){
      newArr.push(todos[i]);
    }
  }
  todos = newArr;
  saveData();
  render ();
}

function render(){
  let list = document.getElementById("list");
  list.innerHTML = "";

  for (let i = 0; i < todos.length; i++){
    let item = todos[i];

    list.innerHTML += `
      <li style="${item.done ? 'text-decoration: line-through;' : ''}">
        ${item.text}
        <div>
          <button onclick="toggleDone(${i})">✔️</button>
          <button onclick="editTodo(${i})">Edit</button>
          <button onclick="deleteTodo(${i})">X</button>
        </div>
      </li>
    `;
  }
}
function handleKey(e) {
  if (e.key === "Enter") {
    addTodo();
  }
}