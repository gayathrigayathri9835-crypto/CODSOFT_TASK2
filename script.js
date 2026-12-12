
const form = document.getElementById("gradeForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const marksInputs = document.querySelectorAll(".marks");

    const marks = Array.from(marksInputs).map(input => input.value);

    if (name === "") {
        alert("Please enter student name!");
        return;
    }

    if (marks.some(mark => mark === "" ||
        Number(mark) < 0 || Number(mark) > 100)) {
        alert("Enter valid marks between 0 and 100!");
        return;
    }

    const total = marks.reduce((sum, mark) => sum + Number(mark), 0);
    const percentage = total / 5;

    let grade;
    let status;

    if (percentage >= 90) {
        grade = "A";
    } else if (percentage >= 80) {
        grade = "B";
    } else if (percentage >= 70) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    status = percentage >= 50 ? "Pass" : "Fail";

    document.getElementById("nameResult").textContent =
        "Student Name: " + name;

    document.getElementById("totalResult").textContent =
        "Total Marks: " + total + " / 500";

    document.getElementById("percentageResult").textContent =
        "Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("gradeResult").textContent =
        "Grade: " + grade;

    document.getElementById("statusResult").textContent =
        "Result: " + status;

    document.getElementById("result").classList.remove("hidden");
});

form.addEventListener("reset", function() {
    document.getElementById("result").classList.add("hidden");
});
