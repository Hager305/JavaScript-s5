// ======================================
// School Management System
// ======================================
// =========================
// Person Class
// =========================

class Person {

    #email;
    #id;

    constructor(name, email, id) {

        this.name = name;
        this.#email = email;
        this.#id = id;

    }

    get email() {
        return this.#email;
    }

    set email(value) {

        if (value.includes("@")) {
            this.#email = value;
        } else {
            console.log("Invalid Email");
        }

    }

    get id() {
        return this.#id;
    }

    set id(value) {

        if (value > 0) {
            this.#id = value;
        } else {
            console.log("Invalid ID");
        }

    }

    describeRole() {
        console.log("I am a person.");
    }

}



// =========================
// Principal Class
// =========================

class Principal extends Person {

    constructor(name, email, id) {

        super(name, email, id);

        this.members = [];

    }

    addMember(member) {

        this.members.push(member);

        console.log(member.name + " Added");

    }

    removeMember(name) {

        this.members = this.members.filter(function(member){

            return member.name !== name;

        });

        console.log(name + " Removed");

    }

    listMembers() {

        console.log("School Members:");

        this.members.forEach(function(member){

            console.log(member.name);

        });

    }

    describeRole() {

        console.log("I manage the school.");

    }

}



// =========================
// Teacher Class
// =========================

class Teacher extends Person {

    constructor(name, email, id, subject) {

        super(name, email, id);

        this.subject = subject;

        this.grades = [];

    }

    gradeStudent(studentName, grade) {

        this.grades.push({

            student: studentName,
            grade: grade

        });

    }

    listGrades() {

        console.log("Student Grades:");

        this.grades.forEach(function(item){

            console.log(item.student + " : " + item.grade);

        });

    }

    describeRole() {

        console.log("I teach " + this.subject);

    }

}



// =========================
// Student Class
// =========================

class Student extends Person {

    constructor(name, email, id) {

        super(name, email, id);

        this.subjects = [];

    }

    enroll(subject) {

        this.subjects.push(subject);

    }

    viewSubjects() {

        console.log(this.name + " Subjects:");

        this.subjects.forEach(function(subject){

            console.log(subject);

        });

    }

    describeRole() {

        console.log("I am a student.");

    }

}



// =========================
// Create Objects
// =========================

let principal = new Principal(
    "Ahmed",
    "principal@gmail.com",
    1
);

let teacher = new Teacher(
    "Sara",
    "teacher@gmail.com",
    2,
    "JavaScript"
);

let student = new Student(
    "Ali",
    "student@gmail.com",
    3
);



// =========================
// Principal Actions
// =========================

principal.addMember(teacher);
principal.addMember(student);

principal.listMembers();



// =========================
// Teacher Actions
// =========================

teacher.gradeStudent("Ali", 95);

teacher.listGrades();



// =========================
// Student Actions
// =========================

student.enroll("JavaScript");
student.enroll("Database");

student.viewSubjects();

// =========================
// Loop Through Members
// =========================

let members = [

    principal,
    teacher,
    student

];

members.forEach(function(member){

    member.describeRole();

});