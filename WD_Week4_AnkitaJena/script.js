// ============================================================
// WEEK 4 ASSIGNMENT: JavaScript Fundamentals - Part 2
// Tasks 1 to 6 are demonstrated in this external JavaScript file.
// ============================================================

// ------------------------- TASK 1: FUNCTIONS -------------------------
// Function declaration with parameters and a return value.
function calculateTotal(mark1, mark2, mark3) {
  return mark1 + mark2 + mark3;
}

// A second function uses the returned total to calculate percentage.
function calculatePercentage(total, maximumMarks) {
  return (total / maximumMarks) * 100;
}

// Function with arguments passed when it is called.
function createGreeting(studentName) {
  return `Hello, ${studentName}! Welcome to the Student Record Manager.`;
}

// Arrow function example.
const getGrade = (percentage) => {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 40) return "D";
  return "F";
};

document.getElementById("runFunctionDemo").addEventListener("click", () => {
  const sampleName = "Ankita";
  const total = calculateTotal(85, 90, 88);
  const percentage = calculatePercentage(total, 300);
  const greeting = createGreeting(sampleName);
  document.getElementById("functionOutput").innerHTML =
    `<strong>${greeting}</strong><br>Total: ${total}/300<br>` +
    `Percentage: ${percentage.toFixed(2)}%<br>Grade: ${getGrade(percentage)}`;
});

// ------------------------- TASK 2: ARRAYS -------------------------
// Create an array, access an element, iterate, add, remove and update.
let courses = ["HTML", "CSS", "JavaScript"];
const courseList = document.getElementById("courseList");
const arrayOutput = document.getElementById("arrayOutput");

function renderCourses() {
  courseList.innerHTML = "";
  courses.forEach((course, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${course}`;
    courseList.appendChild(item);
  });
  arrayOutput.textContent = courses.length
    ? `Array length: ${courses.length} | First element: ${courses[0]}`
    : "The course array is empty.";
}

document.getElementById("addCourse").addEventListener("click", () => {
  const input = document.getElementById("courseInput");
  const course = input.value.trim();
  if (!course) {
    arrayOutput.textContent = "Please enter a course name before adding.";
    return;
  }
  courses.push(course); // Add an element using push().
  input.value = "";
  renderCourses();
});
document.getElementById("removeCourse").addEventListener("click", () => {
  if (courses.length) courses.pop(); // Remove the last element.
  renderCourses();
});
document.getElementById("updateCourse").addEventListener("click", () => {
  if (courses.length) courses[0] = "Updated: " + courses[0]; // Update an element.
  renderCourses();
});
renderCourses();

// ------------------------- TASK 3: OBJECTS -------------------------
// Three practical objects. Properties can be read, changed, added and deleted.
const objectStudents = [
  { name: "Aarav", roll: "ST101", course: "JavaScript", city: "Bhubaneswar" },
  { name: "Diya", roll: "ST102", course: "HTML & CSS", city: "Cuttack" },
  { name: "Rohan", roll: "ST103", course: "Python", city: "Puri" }
];

function renderObjects() {
  const container = document.getElementById("objectOutput");
  container.innerHTML = "";
  objectStudents.forEach((student) => {
    const card = document.createElement("div");
    card.className = "object-card";
    // Access object properties using dot notation.
    card.textContent = `${student.name} | ${student.roll} | ${student.course} | ${student.city}`;
    container.appendChild(card);
  });
}
document.getElementById("updateObject").addEventListener("click", () => {
  const firstStudent = objectStudents[0];
  firstStudent.course = "Advanced JavaScript"; // Update a property.
  firstStudent.email = "aarav@example.com"; // Add a new property.
  delete firstStudent.city; // Remove a property.
  renderObjects();
  document.getElementById("objectMessage").textContent =
    `Updated ${firstStudent.name}: course changed, email added, city property deleted.`;
});
renderObjects();

// ------------------------- TASK 4: DOM MANIPULATION -------------------------
// Select elements, change text/HTML/styles, add and remove elements.
const domHeading = document.getElementById("domHeading");
const domText = document.getElementById("domText");
const domBox = document.getElementById("domDemoBox");
const addedElements = document.getElementById("addedElements");

document.getElementById("changeText").addEventListener("click", () => {
  domHeading.textContent = "The heading has been updated!";
  domText.textContent = "JavaScript changed this text using textContent.";
});
document.getElementById("changeHTML").addEventListener("click", () => {
  domText.innerHTML = "This is <strong>HTML content</strong> inserted using innerHTML.";
});
document.getElementById("changeStyle").addEventListener("click", () => {
  domBox.style.backgroundColor = "#e8f7ef";
  domBox.style.borderColor = "#55a982";
  domBox.style.color = "#176b4b";
});
document.getElementById("addElement").addEventListener("click", () => {
  const newElement = document.createElement("p");
  newElement.className = "output";
  newElement.textContent = `Dynamically added paragraph ${addedElements.children.length + 1}.`;
  addedElements.appendChild(newElement);
});
document.getElementById("removeElement").addEventListener("click", () => {
  if (addedElements.lastElementChild) {
    addedElements.removeChild(addedElements.lastElementChild);
  }
});

// ------------------------- TASK 5: EVENTS -------------------------
// Input event.
document.getElementById("liveInput").addEventListener("input", (event) => {
  const value = event.target.value.trim();
  document.getElementById("livePreview").textContent =
    value ? `You typed: ${value}` : "Your text will appear here.";
});

// Change event.
document.getElementById("colorSelect").addEventListener("change", (event) => {
  const selected = event.target.value;
  const colors = { blue: "#4659d5", green: "#12805c", purple: "#8052b8" };
  const message = document.getElementById("changeMessage");
  message.textContent = `Selected theme: ${selected.charAt(0).toUpperCase() + selected.slice(1)}`;
  message.style.borderLeft = `5px solid ${colors[selected]}`;
});

// Mouse events: mouseenter and mouseleave.
const mouseBox = document.getElementById("mouseBox");
mouseBox.addEventListener("mouseenter", () => {
  mouseBox.textContent = "Mouse entered the box!";
  mouseBox.style.backgroundColor = "#e8edff";
});
mouseBox.addEventListener("mouseleave", () => {
  mouseBox.textContent = "Move your mouse here";
  mouseBox.style.backgroundColor = "#f4f6ff";
});

// Keyboard event.
document.getElementById("keyboardInput").addEventListener("keydown", (event) => {
  document.getElementById("keyMessage").textContent = `Last key pressed: ${event.key}`;
});

// Submit event.
document.getElementById("eventForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("eventName").value.trim();
  document.getElementById("formMessage").textContent = `Form submitted successfully. Hello, ${name}!`;
  event.target.reset();
});

// ------------------------- TASK 6: MINI PROJECT -------------------------
// Student Record Manager combines functions, arrays, objects, DOM and events.
let students = [];
let nextStudentId = 1;

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const managerMessage = document.getElementById("managerMessage");
const studentSearch = document.getElementById("searchStudent");

function getStudentResult(marks) {
  const total = calculateTotal(marks[0], marks[1], marks[2]);
  const percentage = calculatePercentage(total, 300);
  return { total, percentage, grade: getGrade(percentage) };
}

function renderStudents(searchTerm = "") {
  studentTable.innerHTML = "";
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.roll.toLowerCase().includes(searchTerm.toLowerCase())
  );

  document.getElementById("studentCount").textContent = students.length;

  if (filteredStudents.length === 0) {
    const row = document.createElement("tr");
    row.className = "empty-row";
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.textContent = students.length
      ? "No matching student records found."
      : "No student records yet. Add a student using the form above.";
    row.appendChild(cell);
    studentTable.appendChild(row);
    return;
  }

  filteredStudents.forEach((student) => {
    const result = getStudentResult(student.marks);
    const row = document.createElement("tr");

    // textContent is used for user-provided values to avoid injecting HTML.
    const values = [
      student.name,
      student.roll,
      `${result.total}/300`,
      `${result.percentage.toFixed(2)}%`
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const gradeCell = document.createElement("td");
    const gradeBadge = document.createElement("span");
    gradeBadge.className = "grade";
    gradeBadge.textContent = result.grade;
    gradeCell.appendChild(gradeBadge);
    row.appendChild(gradeCell);

    const actionCell = document.createElement("td");
    const actions = document.createElement("div");
    actions.className = "table-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "small-button edit-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEdit(student.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "small-button delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteStudent(student.id));

    actions.append(editButton, deleteButton);
    actionCell.appendChild(actions);
    row.appendChild(actionCell);
    studentTable.appendChild(row);
  });
}

function resetStudentForm() {
  studentForm.reset();
  document.getElementById("editId").value = "";
  document.getElementById("saveStudent").textContent = "Add Student";
  document.getElementById("cancelEdit").classList.add("hidden");
}

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const roll = document.getElementById("studentRoll").value.trim();
  const marks = [
    Number(document.getElementById("mark1").value),
    Number(document.getElementById("mark2").value),
    Number(document.getElementById("mark3").value)
  ];
  const editId = document.getElementById("editId").value;

  if (!name || !roll || marks.some((mark) => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
    managerMessage.textContent = "Please enter a valid name, roll number and marks between 0 and 100.";
    return;
  }

  const duplicateRoll = students.some((student) =>
    student.roll.toLowerCase() === roll.toLowerCase() && student.id !== Number(editId)
  );
  if (duplicateRoll) {
    managerMessage.textContent = "This roll number already exists. Please use a unique roll number.";
    return;
  }

  if (editId) {
    const student = students.find((item) => item.id === Number(editId));
    if (student) {
      student.name = name;
      student.roll = roll;
      student.marks = marks;
      managerMessage.textContent = `${name}'s record has been updated.`;
    }
  } else {
    students.push({ id: nextStudentId++, name, roll, marks });
    managerMessage.textContent = `${name} has been added successfully.`;
  }

  resetStudentForm();
  renderStudents(studentSearch.value);
});

function startEdit(id) {
  const student = students.find((item) => item.id === id);
  if (!student) return;

  document.getElementById("editId").value = student.id;
  document.getElementById("studentName").value = student.name;
  document.getElementById("studentRoll").value = student.roll;
  document.getElementById("mark1").value = student.marks[0];
  document.getElementById("mark2").value = student.marks[1];
  document.getElementById("mark3").value = student.marks[2];
  document.getElementById("saveStudent").textContent = "Update Student";
  document.getElementById("cancelEdit").classList.remove("hidden");
  managerMessage.textContent = `Editing ${student.name}'s record.`;
  document.getElementById("studentName").focus();
}

function deleteStudent(id) {
  const student = students.find((item) => item.id === id);
  if (!student) return;
  students = students.filter((item) => item.id !== id); // Array filter() removes a record.
  if (document.getElementById("editId").value === String(id)) resetStudentForm();
  managerMessage.textContent = `${student.name}'s record has been deleted.`;
  renderStudents(studentSearch.value);
}

document.getElementById("cancelEdit").addEventListener("click", () => {
  resetStudentForm();
  managerMessage.textContent = "Edit cancelled.";
});

studentSearch.addEventListener("input", (event) => {
  renderStudents(event.target.value);
});

renderStudents();
