let total = 0;
let completed = 0;

function addTask(){
    let input = document.getElementById("taskInput");

    let task = input.value;

    if(task == ""){
        alert("PLEASE ADD A TASK");   
    }

    else{
        let li = document.createElement("li");

        li.innerHTML =
        task +
        '<button onclick=doneTask(this)">Done</button>'
        '<button onclick=delteTask(this)">Delete</button>';

        document.getElementById("list").appendChild(li);

        total = total + 1;

        updateCount();

        input.value = "";

    }
}

function delteTask(button){

    let li = button.parentElement;

    if(li.classList.contains("done")) {
        completed = completed - 1;
    }

    total = total - 1;

    li.remove();
    updateCount();
    }

    function updateCount(){
        document.getElementById("total").innerHTML = total;

        document.getElementById("completed").innerHTML = completed;

        document.getElementById("pending").innerHTML = total - completed;
    }
