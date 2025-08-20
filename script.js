let list = document.getElementById("list");
let deleteBtn = document.getElementsByClassName(".delete-btn");
let addBtn = document.getElementById("add-btn");
let input = document.getElementById("input");
let updateBtn = document.getElementById("update-btn");


let array = [{ "task": "Java", "id": Math.random() }, { "task": "Python", "id": Math.random() }, { "task": "JavaScript", "id": Math.random() }]
updateBtn.style.display = "none"
addBtn.addEventListener("click", () => {
    if (input.value.trim() === '') return
    array.push({ "task": input.value, "id": Math.random() });
    render(array)
    input.value = ""
    console.log(array);
})

function render(array) {
    list.innerHTML = ""
    for (let i = 0; i < array.length; i++) {
        let li = document.createElement("li");
        li.innerHTML = `<li class=todo><div class=text>${array[i].task}</div><button class=delete-btn id=${array[i].id} >delete</button><button class=edit-btn id=${array[i].id}>Edit</button></li>`;
        list.append(li);
    }
}
render(array)

list.addEventListener("click", (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const newData = array.filter((value, index) => {
            return value.id != e.target.id
        })
        array = newData
        render(array)
    }
    if (e.target.classList.contains('edit-btn')) {
        const nameArray = array.filter((value,index) => {
            return value.id == e.target.id 
        })
        input.value = nameArray[0].task
        addBtn.style.display = "none"
        updateBtn.style.display = "inline-block"
        taskId = nameArray[0].id
        console.log(taskId);  
        
    }
})

updateBtn.addEventListener("click", (e) => {
    let taskArray = array.map((value) => {
        if (value.id == taskId) {
            value.task = input.value
        }
        return value
    })
    array = taskArray
    render(array)
    input.value = ""
    updateBtn.style.display = "none"
    addBtn.style.display = "inline-block"

})