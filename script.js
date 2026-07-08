// Student Records

const students = [
    {
        name: "Salmaan Ahmed",
        marks: 38,
        class: "3rd",
        address: "India"
    },
    {
        name: "Riya Sharma",
        marks: 85,
        class: "10th",
        address: "123, ABC Colony, Delhi"
    },
    {
        name: "Rohan Patel",
        marks: 70,
        class: "12th",
        address: "456, XYZ Street, Mumbai"
    },
    {
        name: "Priya Singh",
        marks: 95,
        class: "8th",
        address: "789, PQR Nagar, Bangalore"
    },
    {
        name: "Ankit Gupta",
        marks: 60,
        class: "9th",
        address: "101, LMN Road, Kolkata"
    },
    {
        name: "Neha Verma",
        marks: 80,
        class: "11th",
        address: "222, DEF Avenue, Chennai"
    },
    {
        name: "Manoj Kumar",
        marks: 75,
        class: "10th",
        address: "333, GHI Lane, Hyderabad"
    },
    {
        name: "Pooja Mishra",
        marks: 88,
        class: "12th",
        address: "444, STU Colony, Pune"
    },
    {
        name: "Rajesh Singhania",
        marks: 92,
        class: "9th",
        address: "555, VWX Street, Jaipur"
    },
    {
        name: "Sunita Jain",
        marks: 78,
        class: "11th",
        address: "666, RST Road, Ahmedabad"
    },
    {
        name: "Jennifer Smith",
        marks: 87,
        class: "10th Grade",
        address: "123 Maple Street, Anytown, USA"
    },
    {
        name: "Michael Johnson",
        marks: 75,
        class: "9th Grade",
        address: "456 Oak Avenue, Smallville, USA"
    }
];

const container = document.getElementById("studentContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultTitle = document.getElementById("resultTitle");


// Function to Display Students

function displayStudents(studentList) {

    container.innerHTML = "";

    if (studentList.length === 0) {

        container.innerHTML = `
            <div class="no-data">
                No Student Found
            </div>
        `;

        return;
    }

    const cards = studentList.map(student => {

        return `
            <div class="card">

                <h3>Student Name: <span>${student.name}</span></h3>

                <p>Marks: <span>${student.marks}%</span></p>

                <p>Class: <span>${student.class}</span></p>

                <p>Address: <span>${student.address}</span></p>

            </div>
        `;

    });

    container.innerHTML = cards.join("");

}


// Show All Students on Page Load

displayStudents(students);


// Search Function

function searchStudent() {

    const text = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(student => {

        return student.name.toLowerCase().includes(text);

    });

    displayStudents(filteredStudents);

    if (text === "") {

        resultTitle.innerHTML = "";

    } else {

        resultTitle.innerHTML = `Search Results for "${searchInput.value}"`;

    }

}


// Search While Typing

searchInput.addEventListener("keyup", searchStudent);


// Search Button

searchBtn.addEventListener("click", searchStudent);