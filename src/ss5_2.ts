class Student {
    id: number
    age: number
    email: string

    constructor(id: number, age: number, email: string) {
        this.id = id
        this.age = age
        this.email = email
    }
}
const students: Student[] = []
students.push(new Student(1, 19, "nva@example.com"))
students.push(new Student(2, 20, "nvb@example.com"))
students.push(new Student(3, 21, "nvc@example.com"))

for(let student of students) console.log(student)

