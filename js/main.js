
class Student {
    

    // Private Fields
    #name;
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        this.name = name;
        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;

    }

    // Setters
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.#name = value.trim();
    }

    set subject1(value) {
        this.#subject1 = this.validateGrade(value, "المادة الأولى");
    }

    set subject2(value) {
        this.#subject2 = this.validateGrade(value, "المادة الثانية");
    }

    set subject3(value) {
        this.#subject3 = this.validateGrade(value, "المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.validateGrade(value, "نسبة الحضور");
    }

    // Validation Function
    validateGrade(value, fieldName) {

        if (value === "" || value === null || value === undefined) {
            throw new Error(`حقل ${fieldName} مطلوب`);
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(`${fieldName} يجب أن تكون بين 0 و 100`);
        }

        return number;
    }

    // Getters
    get name() {
        return this.#name;
    }

    get subject1() {
        return this.#subject1;
    }

    get subject2() {
        return this.#subject2;
    }

    get subject3() {
        return this.#subject3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }

}


// 1. Array to store students
const studentsList = [];

// 2. Get HTML Elements
const studentName = document.getElementById("studentName");

const subject1 = document.getElementById("subject1");
const subject2 = document.getElementById("subject2");
const subject3 = document.getElementById("subject3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudent");
const graceCommitteeBtn = document.getElementById("graceCommittee");

const errorMessage = document.getElementById("errorMessage");
const studentsDisplay = document.getElementById("studentsDisplay");
const reportDisplay = document.getElementById("reportDisplay");


// 3. Add Student Button
addStudentBtn.addEventListener("click", function () {

    try {

        // Create new student object
        const student = new Student(
            studentName.value,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        // Add student to array
        studentsList.push(student);

        // Display students
        studentsDisplay.innerHTML += `
            <div class="alert alert-light border mb-2">
                <strong>${student.name}</strong>
                <span class="float-start">
                    المتوسط: ${student.average.toFixed(2)}
                </span>
            </div>
        `;

        // Clear error message
        errorMessage.innerHTML = "";
        errorMessage.classList.add("d-none");

        // Clear inputs
        studentName.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

    } catch (error) {

        // Display error on screen
        errorMessage.innerHTML = error.message;
        errorMessage.classList.remove("d-none");

    }

});


graceCommitteeBtn.addEventListener("click", function () {

    // 1. Filter: Get students with average between 40 and 49
    const strugglingStudents = studentsList.filter(student => {
        return student.average >= 40 && student.average <= 49;
    });

    // Check if there are no struggling students
    if (strugglingStudents.length === 0) {

        reportDisplay.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون يحتاجون إلى درجات رأفة.
            </div>
        `;

        return;
    }

    // 2. Map: Add 5 grace marks
    const studentsAfterGrace = strugglingStudents.map(student => {

        return {
            name: student.name,
            oldAverage: student.average,
            newAverage: student.average + 5
        };

    });

    // 3. Reduce: Calculate general average
    const totalAverage = studentsAfterGrace.reduce((total, student) => {
        return total + student.newAverage;
    }, 0);

    const generalAverage = totalAverage / studentsAfterGrace.length;

    // 4. Display Final Report
    reportDisplay.innerHTML = `
        <div class="alert alert-success">
            <h5>التقرير النهائي للجنة الرأفة</h5>

            <p>
                عدد الطلاب المتعثرين:
                <strong>${studentsAfterGrace.length}</strong>
            </p>

            <h6>أسماء الطلاب ونتائجهم:</h6>

            <ul>
                ${studentsAfterGrace.map(student => `
                    <li>
                        ${student.name} :
                        المتوسط قبل الرأفة ${student.oldAverage.toFixed(2)}
                        - بعد الرأفة ${student.newAverage.toFixed(2)}
                    </li>
                `).join("")}
            </ul>

            <hr>

            <p>
                المتوسط العام بعد الرأفة:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>
        </div>
    `;

});

