const users = [{
   id:1, name:"Anni",age:25,salary:50000},
   {id:2, name:"Khushi",age:30,salary:60000},
   {id:3, name:"Rohit",age:39,salary:45000},
   {id:4, name:"Virat",age:38,salary:55000},
   {id:5, name:"Rahul",age:35,salary:70000}
];
const userNames=users.map(user=>user.name);
console.log(userNames);

const highSalary=users.filter(user=>user.salary>50000);
console.log(highSalary);

const totalSalary=users.reduce((total,user)=>total+user.salary,0);
console.log(totalSalary);

    