var studentName = null
var studentGrade = null
var arabicGrade = null

var studentNameInput = document.getElementById("addstudentname")

var studentGradeInput = document.getElementById("addstudentgrade")

var arabicDataInput = document.getElementById("addArabicGrade")


var studentsui = document.getElementById("studentsui")


let studentData = JSON.parse(localStorage.getItem("studentData")) || [];




renderStudents()



function sys() {
    if (
        studentNameInput.value.trim().length > 1 &&
        studentGradeInput.value <= 101 &&
        arabicDataInput.value.trim() <=100
    ) {
      addStudent()  
    }

}

function addStudent() {
    studentName = studentNameInput.value.trim()
    studentGrade = "%" + studentGradeInput.value.trim()
    arabicGrade = studentGradeInput.value.trim()
    studentData.push({name :studentName, grade: studentGrade, arabic :arabicGrade})
    localStorage.setItem ('studentData',JSON.stringify(studentData))
    renderStudents()
    studentGradeInput.value = ""
    studentNameInput.value = ""
    studentGradeInput = ""

}

function renderStudents() {
    localStorage.setItem ('studentData', JSON.stringify(studentData))
    studentsui.innerHTML = ""
    studentData.forEach((student, index) => {
        studentsui.innerHTML += `${student.name} : ${student.grade} :${student.arabic} <button onclick="del(${index})">delete</button><br>`;

})
    ;


}

function del(index) {
    studentData.splice(index,1)
   
    renderStudents()

    }



window.sys = sys;
window.del = del;

