const students = [
  { name: "Aman", marks: 88, class: "10-A", address: "Delhi" },
  { name: "Riya", marks: 92, class: "10-B", address: "Mumbai" },
  { name: "Neha", marks: 78, class: "9-C", address: "Pune" },
  { name: "Arjun", marks: 95, class: "11-A", address: "Bengaluru" },
  { name: "Meera", marks: 81, class: "9-A", address: "Chennai" },
  { name: "Karan", marks: 90, class: "10-A", address: "Jaipur" },
  { name: "Sonia", marks: 84, class: "11-B", address: "Lucknow" },
  { name: "Vikram", marks: 76, class: "12-C", address: "Hyderabad" },
  { name: "Palak", marks: 100, class: "12-C", address: "Bangalore" }
];

const studentGrid = document.getElementById("studentGrid");
const searchBox = document.getElementById("searchBox");

function createStudentCard(student) {
  return `
    <div class="student-card">
      <h3>${student.name}</h3>
      <p><strong>Marks:</strong> ${student.marks}</p>
      <p><strong>Class:</strong> ${student.class}</p>
      <p><strong>Address:</strong> ${student.address}</p>
    </div>
  `;
}

function renderStudents(studentList) {
  if (studentList.length === 0) {
    studentGrid.innerHTML = '<div class="no-result">No student found matching your search.</div>';
    return;
  }

  // Map is used to populate the student cards from the array of records.
  const cards = studentList.map(createStudentCard).join("");
  studentGrid.innerHTML = cards;
}

function searchStudents() {
  const searchText = searchBox.value.trim().toLowerCase();

  // Filter is used to get students whose names match the typed search text.
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchText)
  );

  renderStudents(filteredStudents);
}

searchBox.addEventListener("input", searchStudents);
renderStudents(students);
