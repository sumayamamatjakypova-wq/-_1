const input = document.getElementById("input");
const add = document.getElementById("add");
const ul = document.getElementById("ul");

function createTask() {
    if (input.value === "") return;

    const li = document.createElement("li");
    li.textContent = input.value;

    li.onclick = function () {
        li.style.textDecoration = 
        li.style.textDecoration === "line-through" ? "none" : "line-through";
    };

    li.oncontextmenu = function () {
        li.remove();
    };

    li.ondblclick = function () {
        const textBefore = li.textContent;

        const inputEdit = document.createElement("input");
        inputEdit.value = textBefore;

        li.textContent = "";
        li.appendChild(inputEdit)
        

        inputEdit.focus();

        inputEdit.onkeydown = function (e) {
            if (e.key === "Enter") {
                li.textContent = inputEdit.value;
            }
            if (e.key === "Escape") {
                li.textContent = textBefore;
            }
        };
    };

}