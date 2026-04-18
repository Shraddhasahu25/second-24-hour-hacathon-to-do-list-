let input = document.getElementById("inp");
let list = document.getElementById("abtn");

function addlist() {

    let task = input.value;
    if (task == "") {
        alert("wright the task");
        return;
    }

    let li = document.createElement("li");

    li.innerText = task;

    list.appendChild(li);

    input.value = "";
}
function deletelist(){
    list.innerHTML = " "
}

