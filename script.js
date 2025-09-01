const daysContainer = document.getElementById("parent");
function saveData() {
    localStorage.setItem("data", daysContainer.innerHTML);
}
function loadData() {
    daysContainer.innerHTML = localStorage.getItem("data");
}
loadData();

const today = new Date();
const dateOnly = today.toISOString().split('T')[0];
const day = dateOnly.slice(8,);
const yr = dateOnly.slice(0, 4);
const mon =dateOnly.slice(5, 7);
const todayDate = `${day}/${mon}/${yr}`;



function entryValue() {
    let entry = document.getElementById("message").value.trim();
    if (entry === "") {
        window.alert("You left the entry field empty");
    }
    else {
        const lines = entry.split('\n');
        const parentDiv = document.getElementById("parent");
        const newDiv = document.createElement('div');
        newDiv.classList.add("day");
        const listItems = lines.map(line => `<li>${line}</li>`).join("");
        newDiv.innerHTML = `<h2>${todayDate}</h2><ul>${listItems}</ul>`;
        parentDiv.appendChild(newDiv);
        saveData();
    }
}


