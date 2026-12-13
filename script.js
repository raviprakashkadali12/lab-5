// (a) Array of objects
const enrollments = [
  { studentName: "Arun",  rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS",   department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
  { studentName: "Divya", rollNumber: "104", courseName: "Python",     department: "IT",  status: "Enrolled" },
  { studentName: "Ravi",  rollNumber: "105", courseName: "Python",     department: "IT",  status: "Enrolled" }
];

// (b) Array methods
// filter(): students belonging to the selected department
const getByDepartment = (department) =>
  enrollments.filter((record) => record.department === department);

// map(): names of students in a particular course
const getNamesByCourse = (course) =>
  enrollments
    .filter((record) => record.courseName === course)
    .map((record) => record.studentName);

// reduce(): count of students whose status is "Enrolled" in a course
const countEnrolled = (course) =>
  enrollments.reduce(
    (count, record) =>
      record.courseName === course && record.status === "Enrolled" ? count + 1 : count,
    0
  );

// (c) Dynamic output display
const departmentSelect = document.getElementById("department");
const courseSelect = document.getElementById("course");

const fillSelect = (select, values) => {
  select.replaceChildren(...values.map((value) => new Option(value, value)));
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

function showCourse() {
  const course = courseSelect.value;
  setText("courseLabel", course);
  setText("countLabel", course);
  setText("courseStudents", getNamesByCourse(course).join(", "));
  setText("total", countEnrolled(course));
}

function showDepartment() {
  const department = departmentSelect.value;
  const records = getByDepartment(department);

  setText("selected", department);
  setText("students", records.map((record) => record.studentName).join(", "));

  const rows = records.map((record) => {
    const row = document.createElement("tr");
    [record.rollNumber, record.studentName, record.courseName, record.department, record.status]
      .forEach((value) => { row.insertCell().textContent = value; });
    row.lastChild.className = record.status;
    return row;
  });
  document.getElementById("records").replaceChildren(...rows);

  // Offer only the courses of this department
  fillSelect(courseSelect, [...new Set(records.map((record) => record.courseName))]);
  showCourse();
}

departmentSelect.addEventListener("change", showDepartment);
courseSelect.addEventListener("change", showCourse);

fillSelect(departmentSelect, [...new Set(enrollments.map((record) => record.department))]);
showDepartment();
