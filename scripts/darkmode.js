// $("#darkModeToggle").click(function () {
//     // Apply or Remove the dark-mode class
//     $("body").toggleClass("dark-mode");
// });

// //dark mode toggle with localstorage
// $(document).ready(function() {
//     // load dark mode preference from localstorage
//     let darkMode = localStorage.getItem("darkMode");
//     if (darkMode === "enabled") 
//         $("body").addClass("dark-mode");
//         $("#darkModeToggle").text("");

//     }

//     //toggle dark mode on button click
//     $("#darkModeToggle").click(function(){
//         $("body").toggleClass("dark-mode");
//         $(this).text(isDarkMode ? "" : "");

//         //save preference to localStorage
//         if (isDarkMode) {
//             localStorage.setItem("darkMode", "enabled");
    
//         } else {
//             localStorage.setItem("darkMode", "disabled");
//         }
//     });
// });

$(document).ready(function() {

    // 1. Check saved preference
    let darkMode = localStorage.getItem("darkMode");

    if (darkMode === "enabled") {
        $("body").addClass("dark-mode");
        $("#darkModeToggle").text("☀️ Light Mode");
    } else {
        $("#darkModeToggle").text("🌙 Dark Mode");
    }

    // 2. Button Click Toggle
    $("#darkModeToggle").click(function () {

        $("body").toggleClass("dark-mode");

        let isDarkMode = $("body").hasClass("dark-mode");

        // Update button text
        $(this).text(isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode");

        // Save mode to localStorage
        if (isDarkMode) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }
    });

});
