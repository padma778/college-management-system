

const API_URL = "http://127.0.0.1:5000";

// LOAD ALL DATA
window.addEventListener("load", function () {
    loadDashboard();
    loadStudents();
    loadTeachers();
    loadCourses();
    loadAttendance();
    loadFees();
});


// DASHBOARD
async function loadDashboard() {
    try {
        const response = await fetch(API_URL + "/api/dashboard");
        const data = await response.json();

        document.getElementById("totalStudents").textContent = data.students;
        document.getElementById("totalTeachers").textContent = data.teachers;
        document.getElementById("totalCourses").textContent = data.courses;
        document.getElementById("totalAttendance").textContent = data.attendance;
        document.getElementById("totalFees").textContent = data.fees;
    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}


// STUDENTS
async function loadStudents() {
    try {
        const response = await fetch(API_URL + "/api/students");
        const students = await response.json();
        const table = document.getElementById("studentTable");
        table.innerHTML = "";

        students.forEach(student => {
            table.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                </tr>`;
        });
    } catch (error) {
        console.error("Student Error:", error);
    }
}

document.getElementById("studentForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const email = document.getElementById("studentEmail").value;
    const course = document.getElementById("studentCourse").value;

    const response = await fetch(API_URL + "/api/students", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, email, course})
    });

    const data = await response.json();
    document.getElementById("studentMessage").textContent = data.message || data.error;

    if (response.ok) {
        this.reset();
        loadStudents();
        loadDashboard();
    }
});


// TEACHERS
async function loadTeachers() {
    try {
        const response = await fetch(API_URL + "/api/teachers");
        const teachers = await response.json();
        const table = document.getElementById("teacherTable");
        table.innerHTML = "";

        teachers.forEach(teacher => {
            table.innerHTML += `
                <tr>
                    <td>${teacher.id}</td>
                    <td>${teacher.name}</td>
                    <td>${teacher.subject}</td>
                </tr>`;
        });
    } catch (error) {
        console.error("Teacher Error:", error);
    }
}

document.getElementById("teacherForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("teacherName").value;
    const subject = document.getElementById("teacherSubject").value;

    const response = await fetch(API_URL + "/api/teachers", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, subject})
    });

    const data = await response.json();
    document.getElementById("teacherMessage").textContent = data.message || data.error;

    if (response.ok) {
        this.reset();
        loadTeachers();
        loadDashboard();
    }
});


// COURSES
async function loadCourses() {
    try {
        const response = await fetch(API_URL + "/api/courses");
        const courses = await response.json();
        const table = document.getElementById("courseTable");
        table.innerHTML = "";

        courses.forEach(course => {
            table.innerHTML += `
                <tr>
                    <td>${course.id}</td>
                    <td>${course.name}</td>
                    <td>${course.duration}</td>
                    <td>₹${course.fees}</td>
                </tr>`;
        });
    } catch (error) {
        console.error("Course Error:", error);
    }
}

document.getElementById("courseForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("courseName").value;
    const duration = document.getElementById("courseDuration").value;
    const fees = document.getElementById("courseFees").value;

    const response = await fetch(API_URL + "/api/courses", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, duration, fees})
    });

    const data = await response.json();
    document.getElementById("courseMessage").textContent = data.message || data.error;

    if (response.ok) {
        this.reset();
        loadCourses();
        loadDashboard();
    }
});


// ATTENDANCE
async function loadAttendance() {
    try {
        const response = await fetch(API_URL + "/api/attendance");
        const records = await response.json();
        const table = document.getElementById("attendanceTable");
        table.innerHTML = "";

        records.forEach(record => {
            table.innerHTML += `
                <tr>
                    <td>${record.id}</td>
                    <td>${record.student_name}</td>
                    <td>${record.date}</td>
                    <td>${record.status}</td>
                </tr>`;
        });
    } catch (error) {
        console.error("Attendance Error:", error);
    }
}

document.getElementById("attendanceForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const student_name = document.getElementById("attendanceName").value;
    const date = document.getElementById("attendanceDate").value;
    const status = document.getElementById("attendanceStatus").value;

    const response = await fetch(API_URL + "/api/attendance", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({student_name, date, status})
    });

    const data = await response.json();
    document.getElementById("attendanceMessage").textContent = data.message || data.error;

    if (response.ok) {
        this.reset();
        loadAttendance();
        loadDashboard();
    }
});


// FEES
async function loadFees() {
    try {
        const response = await fetch(API_URL + "/api/fees");
        const fees = await response.json();
        const table = document.getElementById("feesTable");
        table.innerHTML = "";

        fees.forEach(fee => {
            table.innerHTML += `
                <tr>
                    <td>${fee.id}</td>
                    <td>${fee.student_name}</td>
                    <td>${fee.course}</td>
                    <td>₹${fee.total_fees}</td>
                    <td>₹${fee.paid_fees}</td>
                    <td>₹${fee.remaining_fees}</td>
                </tr>`;
        });
    } catch (error) {
        console.error("Fees Error:", error);
    }
}

document.getElementById("feesForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const student_name = document.getElementById("feeStudentName").value;
    const course = document.getElementById("feeCourse").value;
    const total_fees = document.getElementById("totalFees").value;
    const paid_fees = document.getElementById("paidFees").value;

    const response = await fetch(API_URL + "/api/fees", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({student_name, course, total_fees, paid_fees})
    });

    const data = await response.json();
    document.getElementById("feesMessage").textContent = data.message || data.error;

    if (response.ok) {
        this.reset();
        loadFees();
        loadDashboard();
    }
});


// LOGIN - SIMPLE MESSAGE ONLY

// LOGIN SYSTEM
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (email === "admin@gmail.com" && password === "admin123") {

        message.textContent = "Login Successfully!";
        message.style.color = "green";

        document.querySelector("header").style.display = "flex";
        document.querySelector(".hero").style.display = "block";

        document.querySelectorAll(
            ".student-section, .features, .about, footer"
        ).forEach(section => {
            section.style.display = "";
        });

        document.querySelector(".login-section").style.display = "none";

        window.scrollTo(0, 0);

    } else {
        message.textContent = "Invalid Email or Password!";
        message.style.color = "red";
    }
});

