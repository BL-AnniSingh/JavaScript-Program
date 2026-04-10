//First way to create an object
const User={
    name:'Anni',
    age:25,
    email:'anni@example.com'

}
console.log(User);

//Second way to create an object using constructor function
function Person(name,age,email){
    this.name=name;
    this.age=age;
    this.email=email;
}
const person1=new Person('Anni',25,'anni@example.com');
console.log(person1);

//Third way to create an object using class
class Employee{
    constructor(name,age,email){    
        this.name=name;
        this.age=age;
        this.email=email;
    }
}
const employee1=new Employee('Anni',25,'anni@example.com');
console.log(employee1);

//Fourth way to create a object using new  key

const p1 = new Person("Ram", 20);
const p2 = new Person("Sita", 22);
console.log(p1);
console.log(p2);

