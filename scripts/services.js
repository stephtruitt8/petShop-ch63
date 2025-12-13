

//$("#servicesForm").submit(function (event) {
 //   event.preventDefault();
//
   // $("p").css("border", "red");


    //alert("butttttt");

    //1. Get the values - using jQuery
    //const serviceName = $("#serviceName").val().trim();
    //const serviceDescription = $("#serviceDescription").val().trim();
    //const servicePrice = $("#servicePrice").val();

   // let isValid = true;

    //trim cleans the value

   // $("#serviceForm input, #serviceForm textarea").css("border", "");

    // 2. Validate the data
   // if("serviceName"){
        //Notify the user: 1)alert, 2)adding red border
   //     $("#serviceName").css("border", "solid 2px red");
   // } else {
        // Use the data
        //alert("Data saved successfully");
   // }
    
  //  if("serviceDescription"){
        //alert("All fields are required")
   // } else {
       // alert("Data saved successfully");
   // }


  //  if("servicePrice"){
        //alert("All fields are required")
   // } else {
        //alert("Data saved successfully");
    //}

    //4. Clear the form
    //this.reset();

//});




//assignment: $("p").css("border", "red");

// $(document).ready(function () {
//     $("#serviceForm").submit(function (event) {
//         event.preventDefault(); 

//         let isValid = true;

//         // Clear previous error styles
//         $("#serviceForm input, #serviceForm textarea").css("border", "");

//         // Validate Name
//         if ($("#serviceName").val().trim() === "") {
//             $("#serviceName").css("border", "2px solid red");
//             isValid = false;
//         }

//         // Validate Price
//         if ($("#servicePrice").val().trim() === "") {
//             $("#servicePrice").css("border", "2px solid red");
//             isValid = false;
//         }

//         // Validate Description
//         if ($("#serviceDesc").val().trim() === "") {
//             $("#serviceDesc").css("border", "2px solid red");
//             isValid = false;
//         }

//         if (isValid) {
//             console.log("Form submitted!");
//             // You can run your submit function here
//         }
//     });
// });


// $("#servicesForm").submit(function(event){
//     //prevent the browser from refreshing
//     event.preventDefault();


// //remove red borders

// //1. Get the Values - using jQuery
//     const serviceName = $("#serviceName").val().trim();
//     const serviceDescription = $("#serviceDescription").val().trim();
//     const servicePrice = $("#servicePrice").val().trim();

// //2 Validate the inputs
// if(!serviceName){
//     //notify the user: 1)alert, 2)adding the red border.
//         alert("All fields are required");
//         $("#serviceName").css("border", "solid 2px red");

//          return;
// } else {
//     //3. use the data
//     // save the service info in the local 
//     localStorage.setItem("serviceName", serviceName)
//     alert("Data saved successfully");
//     $("#serviceName").css("border", "solid 1px lightgrey");

//     }
//     //4. clear the form
//     this.reset();

// if(!serviceDescription){
//         alert("All fields are required");
//         $("#serviceDescription").css("border", "solid 2px red");

//          return;
// } else {
//     localStorage.setItem("serviceDescription", serviceDescription)
   
//     $("#serviceDescription").css("border", "solid 1px lightgrey");

//     }
//     this.reset();


// if(!servicePrice){
//         alert("All fields are required");
//         $("#servicePrice").css("border", "solid 2px red");

//          return;
// } else {
//     localStorage.setItem("servicePrice", servicePrice)
    
//     $("#servicePrice").css("border", "solid 1px lightgrey");

//     }
//     this.reset();
// });

$("#servicesForm").submit(function(event){
    event.preventDefault();

    // Remove old borders
    $("#serviceName, #serviceDescription, #servicePrice")
        .css("border", "1px solid lightgrey");

    let hasError = false;

    const serviceName = $("#serviceName").val().trim();
    const serviceDescription = $("#serviceDescription").val().trim();
    const servicePrice = $("#servicePrice").val().trim();

    // Validate Name
    if(!serviceName){
        $("#serviceName").css("border", "2px solid red");
        hasError = true;
    }

    // Validate Description
    if(!serviceDescription){
        $("#serviceDescription").css("border", "2px solid red");
        hasError = true;
    }

    // Validate Price
    if(!servicePrice){
        $("#servicePrice").css("border", "2px solid red");
        hasError = true;
    }

    // If any errors → show alert and stop
    if(hasError){
        alert("All fields are required");
        return;
    }

    // Save to localStorage
    localStorage.setItem("serviceName", serviceName);
    localStorage.setItem("serviceDescription", serviceDescription);
    localStorage.setItem("servicePrice", servicePrice);

    alert("Data saved successfully!");

    // Reset form ONCE
    this.reset();
});

// Retrieve data

$("#retrieveBtn").click(function (e){
    e.preventDefault();

    const serviceName = localStorage.getItem("serviceName");
    const serviceDescription = localStorage.getItem("serviceDescription");
    const servicePrice = localStorage.getItem("servicePrice");

    const newCard = `
    <div class="card-body">
        <h5 class="card-title">${serviceName}</h5>
        <p class="card-text">${serviceDescription}</p>
        <p class="card-text">${servicePrice}</p>
    </div>
    
    `;

    $("#result").html(newCard);

})


// Delete 
$("#deleteBtn").click(function(e){
    e.preventDefault();

    const confirmation = confirm("are you sure you want to delete the data?");

        if(confirmation) {
            // by key
            //localStorage.removeItem("username");

            //everything
            localStorage.clear()
        }
});
