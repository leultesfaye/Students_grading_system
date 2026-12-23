// Minimum score needed for each grade, highest first. Edit to match your school.
const GRADE_SCALE = [[90, "A"], [80, "B"], [70, "C"], [60, "D"], [0, "F"]];
const getGrade = (score) => GRADE_SCALE.find(([min]) => score >= min)[1];

const $ = (id) => document.getElementById(id);
const courses = $("courses");
const result = $("result");

// Returns the score as a number, or null if empty or outside 0-100.
function readScore(input) {
  const n = Number(input.value);
  return input.value !== "" && n >= 0 && n <= 100 ? n : null;
}

// Updates the ring from whatever valid scores are typed in so far.
function updateSummary() {
  const scores = [...courses.querySelectorAll(".score")].map(readScore).filter((n) => n !== null);
  const average = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  $("liveAverage").textContent = Number(average.toFixed(1));
  $("ring").style.setProperty("--value", average);
  $("liveGrade").textContent = scores.length ? `Current grade: ${getGrade(average)}` : "Enter a score to begin";
}

function addCourse() {
  const row = document.createElement("div");
  row.className = "course";
  row.innerHTML = `
    <label>Course name <input class="title" placeholder="e.g. Web Design"></label>
    <label>Score (%) <input class="score" type="number" min="0" max="100" step="any" placeholder="0"></label>
    <span class="letter">-</span>
    <button type="button" class="remove">Remove</button>`;

  const score = row.querySelector(".score");
  score.addEventListener("input", () => {
    const n = readScore(score);
    row.querySelector(".letter").textContent = n === null ? "-" : getGrade(n);
  });
  row.querySelector(".remove").addEventListener("click", () => {
    row.remove();
    result.hidden = true;
    updateSummary();
  });
  courses.appendChild(row);
}

function show(lines, isError = false) {
  result.hidden = false;
  result.className = isError ? "error" : "";
  result.replaceChildren(...lines.map((text) => {
    const div = document.createElement("div");
    div.textContent = text;
    return div;
  }));
}

$("add").addEventListener("click", addCourse);
$("form").addEventListener("input", () => {
  result.hidden = true;
  updateSummary();
});

$("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const [name, id, department] = ["name", "studentId", "department"].map((f) => $(f).value.trim());
  if (!name || !id || !department) return show(["Fill in name, ID and department."], true);

  const rows = [...courses.children];
  if (rows.length === 0) return show(["Add at least one course."], true);

  let total = 0;
  for (const row of rows) {
    const n = readScore(row.querySelector(".score"));
    if (!row.querySelector(".title").value.trim() || n === null) {
      return show(["Every course needs a name and a score from 0 to 100."], true);
    }
    total += n;
  }

  const average = total / rows.length;
  show([
    `${name} (${id}), ${department}`,
    `Courses: ${rows.length}`,
    `Average: ${average.toFixed(2)}`,
    `Final grade: ${getGrade(average)}`,
  ]);
});

// start with three empty rows
for (let i = 0; i < 3; i++) addCourse();
