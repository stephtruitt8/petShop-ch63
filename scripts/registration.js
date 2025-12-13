// 1. Identify the form
const productForm = document.querySelector("form");
const productTable = document.getElementById("productTable"); // Updated

// Product Contstructor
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



// 2. Pull the infomation
function onSubmitProduct(event) {
    //Not Mandatory, only to prevent the refresh and see logs
    event.preventDefault();

    //Test the function with a console log
    console.log("Register Button Clicked");

    //Use the input name to pull the data
    const name = productForm.elements["petName"].value;
    const age = productForm.elements["petAge"].value;
    const gender = productForm.elements["petGender"].value;
    const breed = productForm.elements["petBreed"].value;
    const services = productForm.elements["petServices"].value;

    //test: Verify the data
    console.log(`
         Product Name: ${name} -
         Product Age: ${age} -
         Product Gender: ${gender} -
         Product Gender: ${breed} -
         Product Gender: ${services}
         `);

    const newProduct = new Pet(name, age, gender, breed, services);

    //Test: Verify the new object
    console.log(newProduct);

    // 3. Use the infomation
        const row = addRow(newProduct);
        productTable.appendChild(row)

        productForm.reset();
}

function addRow(newProduct){
    const row = document.createElement("tr");

    row.innerHTML = `
        <td> ${newProduct.name}</td>
        <td> ${newProduct.age}</td>
        <td> ${newProduct.gender}</td>
        <td> ${newProduct.breed}</td>
        <td> ${newProduct.service}</td>
        <td> <button class="btn btn-warning btn-sm edit-btn"> Edit </button> </td>
        <td> <button class="btn btn-danger btn-sm delete-btn"> Delete </td>
    `;

    // Edit Function
    row.querySelector(".edit-btn").addEventListener("click", function (){
        alert("Edit button has been cleared");
    });

    // Delete Function
    row.querySelector(".delete-btn").addEventListener("click", function (){
        const confirmation = confirm("Are you sure you want to delete this");
        
        if(!confirmation) return;

        row.remove();
    });

    return row;
}