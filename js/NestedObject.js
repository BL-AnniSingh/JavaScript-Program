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
console.log("Zip:",Customer.address.zip.up);
console.log("Phone Numbers:",Customer.phno.join(", "));

Customer.address.zip='600002';
console.log(Customer);

//DELETING PROPERTIES FROM THE OBJECT
delete Customer.address.zip;
delete Customer.email;
console.log(Customer);

//ADDING NEW PROPERTIES TO THE OBJECT
Customer.gender = "Female";
Customer.address.country = "India";
Customer.phno.push("5555555555");

//UPDATE THE EXISTING PROPERTIES
Customer.age = 26;
Customer.address.city = "Bangalore";
Customer.phno.push("5555555555");