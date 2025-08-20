let student1 = {
  name: "Raj",
  age: 17,
  course: "IT",
  roll: 1,
};

let student2 = {
  name: "shyam",
  age: 17,
  course: "IT",
  roll: 1,
};

function Student(name, age, course, roll) {
  this.name = name;
  this.age = age;
  this.course = course;
  this.roll = roll;
}

let Student3 = new Student("krishna", 50, "mca", 45);
console.log(student1);
console.log(student2);
console.log(Student3);
