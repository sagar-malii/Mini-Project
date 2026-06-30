
let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

/* LOGIN */
function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(u === "admin" && p === "1234") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("app").classList.remove("hidden");
        render();
    } else {
        alert("Wrong credentials!");
    }
}

/* ADD / UPDATE */
function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let marks = document.getElementById("marks").value;

    if(!name || !roll || !marks) return alert("Fill all fields");

    let data = { name, roll, marks };

    if(editIndex === -1) {
        students.push(data);
    } else {
        students[editIndex] = data;
        editIndex = -1;
    }

    save();
    render();
    clear();
}

/* RENDER */
function render() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((s, i) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.roll}</td>
            <td>${s.marks}</td>
            <td>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

/* DELETE */
function deleteStudent(i) {
    students.splice(i, 1);
    save();
    render();
}

/* EDIT */
function editStudent(i) {
    document.getElementById("name").value = students[i].name;
    document.getElementById("roll").value = students[i].roll;
    document.getElementById("marks").value = students[i].marks;
    editIndex = i;
}

/* SEARCH */
function searchStudent() {
    let val = document.getElementById("search").value.toLowerCase();
    document.querySelectorAll("tbody tr").forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(val) ? "" : "none";
    });
}

/* LOCAL STORAGE */
function save() {
    localStorage.setItem("students", JSON.stringify(students));
}

/* CLEAR */
function clear() {
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("marks").value = "";
}