// Login Function
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("user", user);
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid Login!";
    }
}

// Dashboard logic
if (window.location.pathname.includes("dashboard.html")) {

    let user = localStorage.getItem("user");
    document.getElementById("userDisplay").innerText =
        "Logged in as: " + user;

    // Course list
    let courses = [
        "Computer Science",
        "Artificial Intelligence",
        "Data Science",
        "Cyber Security",
        "Mechanical Engineering",
        "Civil Engineering",
        "Business Management",
        "Digital Marketing"
    ];

    let enrolled = JSON.parse(localStorage.getItem("enrolled")) || [];

    let courseDiv = document.getElementById("courseList");
    let enrolledList = document.getElementById("enrolledList");

    // Display all courses
    function displayCourses() {
        courseDiv.innerHTML = "";
        courses.forEach(course => {
            let div = document.createElement("div");
            div.className = "course";

            div.innerHTML = `
                <h4>${course}</h4>
                <button onclick="enroll('${course}')">Enroll</button>
            `;
            courseDiv.appendChild(div);
        });
    }

    // Display enrolled courses
    function displayEnrolled() {
        enrolledList.innerHTML = "";
        enrolled.forEach(course => {
            let li = document.createElement("li");
            li.innerHTML = `
                ${course}
                <button onclick="removeCourse('${course}')">Remove</button>
            `;
            enrolledList.appendChild(li);
        });
    }

    // Enroll function
    window.enroll = function(course) {
        if (!enrolled.includes(course)) {
            enrolled.push(course);
            localStorage.setItem("enrolled", JSON.stringify(enrolled));
            displayEnrolled();
        }
    }

    // Remove function
    window.removeCourse = function(course) {
        enrolled = enrolled.filter(c => c !== course);
        localStorage.setItem("enrolled", JSON.stringify(enrolled));
        displayEnrolled();
    }

    displayCourses();
    displayEnrolled();
}

// Logout
function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}