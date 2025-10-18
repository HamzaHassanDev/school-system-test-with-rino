var studentData = JSON.parse(localStorage.getItem("studentData")) || [];

var studentShow = document.getElementById("message")




window.showStudent = function() {
    var nameInput = document.getElementById("studentname").value.trim()
    studentShow.innerHTML = "";
    for (let i = 0; i < studentData.length; i++) {
        if (nameInput.toLowerCase() === studentData[i].name.toLowerCase()) {
            studentShow.innerHTML += studentData[i].name + " " + studentData[i].grade + " " +studentData[i].arabic
            return;
    
        }
        

    }

    if (nameInput.length >= 1) {
    studentShow.innerHTML = "اسم الطالب غير مسجل لدينا"
    }

    if (nameInput.length < 1) {
        studentShow.innerHTML = "برجاء كتابه اسم الطالب" }
}   