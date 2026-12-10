
/* When the user scrolls down, hide the navbar. When the user scrolls up, show the navbar */
var prevScrollpos = window.pageYOffset;
window.onscroll = function() {
    var currentScrollPos = window.pageYOffset;
    if (prevScrollpos > currentScrollPos) {
        document.getElementById("byline").style.display = "block";
        document.getElementById("date").style.display = "block";

    }
    else {
        document.getElementById("byline").style.display = "none";
        document.getElementById("date").style.display = "none";

    }
    prevScrollpos = currentScrollPos;
}





/

/* Open when someone clicks close filter button */
function openFilterNav() {
    document.getElementById("filterNav").style.display = "block";
}



/* Close when someone clicks close button (OK-button) */
function closeFilterNav() {
    document.getElementById("filterNav").style.display = "none";
}








// // Dropdown menu
// // https://www.w3schools.com/howto/howto_js_dropdown_sidenav.asp
// //* Loop through all dropdown buttons to toggle between hiding and showing its dropdown content - This allows the user to have multiple dropdowns without any conflict */
// var dropdown = document.getElementsByClassName("dropdown-btn");
// var i;
//
// for (i = 0; i < dropdown.length; i++) {
//     dropdown[i].addEventListener("click", function() {
//         this.classList.toggle("active");
//         var dropdownContent = this.nextElementSibling;
//         if (dropdownContent.style.display === "block") {
//             dropdownContent.style.display = "none";
//         } else {
//             dropdownContent.style.display = "block";
//         }
//     });
// }