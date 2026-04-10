const Customer={
    name:"Anni Singh",
    age:25,
    email:'anni@gmail.com',
    address:{
        street:'123 Main St',
        city:'Chennai',
        state:'TN',
        zip:'600001'
    },
    phno:['1234567890','9876543210']
}
console.log(Customer);

//we can print customer details like this as well
console.log("Name:",Customer.name);
console.log("Age:",Customer.age);
console.log("Email:",Customer.email);       
console.log("Street:",Customer.address.street);
console.log("City:",Customer.address.city);
console.log("State:",Customer.address.state);
console.log("Zip:",Customer.address.zip);
console.log("Phone Numbers:",Customer.phno.join(", "));