let students = [];

function addStudent() {

    let id = document.getElementById("studentId").value;
    let name = document.getElementById("studentName").value;
    let course = document.getElementById("course").value;

    if (id === "" || name === "" || course === "") {
        alert("Please enter all student details.");
        return;
    }

    let existingStudent = students.find(function(student) {
    return student.id === id;
});

if (existingStudent) {
    alert("Student ID already exists.");
    return;
}

    students.push({
        id: id,
        name: name,
        course: course
    });


    alert("Student added successfully!");

    displayStudents();

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("course").value = "";
}


function displayStudents() {

    let output = "";

    students.forEach(function(student) {

        output += `
            <div>
                <p>
                    <b>Student ID:</b> ${student.id}
                    <br>
                    <b>Name:</b> ${student.name}
                    <br>
                    <b>Course:</b> ${student.course}
                </p>
                <hr>
            </div>
        `;

    });

    document.getElementById("studentList").innerHTML = output;
}


function searchStudent() {

    let id = document.getElementById("searchId").value;

    let student = students.find(function(student) {
        return student.id === id;
    });

    if (student) {

        document.getElementById("studentList").innerHTML = `
            <h3>Student Found</h3>
            <p>Student ID: ${student.id}</p>
            <p>Name: ${student.name}</p>
            <p>Course: ${student.course}</p>
        `;

    } else {

        alert("Student not found.");

    }
}


function deleteStudent() {

    let id = document.getElementById("searchId").value;

    students = students.filter(function(student) {
        return student.id !== id;
    });

    alert("Student deleted successfully!");

    displayStudents();
}