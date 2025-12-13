//let objectName = {
    //key: "value",
//}
//let arrayName = [];

let pet1 = {
    Name: "Spot",
    Age: "7",
    Gender: "Male",
    Service: "Bath",
    Breed: "Dog",
}

let pet2 = {
    Name: "Jojo",
    Age: "5",
    Gender: "Female",
    Service: "Groom",
    Breed: "Dog",
}

let pet3 = {
    Name: "Blaze",
    Age: "3",
    Gender: "Female",
    Service: "Trimming",
    Breed: "Cat",
}

let petsList = [pet1, pet2, pet3];
console.log(petsList);

// display the pets const
console.log(petsList.length);

// display pets name
for(let i=0; i < petsList.length; i++){
    console.log(petsList[i].name);
}
    
//let petsList = document.getElementById("petsList")
petsList.innerHTML = "Total pets registered: " + petsList;

// Constructor
function Pet(name, age, gender, breed, service){
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.breed = breed;
    this.service = service;
}

let Pet2 = new Pet("Jojo", 5, "Female");

// print 2 name
console.log(Pet2.name);
console.log(Pet2.age);
console.log(Pet2.gender);



