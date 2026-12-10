/* Open when someone clicks on the span element */
function openDeskNav() {
    document.getElementById("dNav").style.display = "block";
}

/* Close when someone clicks on the "x" symbol inside the overlay */
function closeDeskNav() {
    document.getElementById("dNav").style.display = "none";
}

/* Open when someone clicks on the span element */
function openMobileNav() {
    document.getElementById("mNav").style.display = "block";
}

/* Close when someone clicks on the "x" symbol inside the overlay */
function closeMobileNav() {
    document.getElementById("mNav").style.display = "none";
}




(function($) { // Begin jQuery
    $(function() { // DOM ready
        // If a link has a dropdown, add sub menu toggle.
        $('nav ul li a:not(:only-child)').click(function(e) {
            $(this).siblings('.nav-dropdown').toggle();
            // Close one dropdown when selecting another
            $('.nav-dropdown').not($(this).siblings()).hide();
            e.stopPropagation();
        });
        // Clicking away from dropdown will remove the dropdown class
        $('html').click(function() {
            $('.nav-dropdown').hide();
        });
        // Toggle open and close nav styles on click
        // $('#nav-toggle').click(function() {
        //     $('nav ul').slideToggle();
        // });
        // // Hamburger to X toggle
        // $('#nav-toggle').on('click', function() {
        //     this.classList.toggle('active');
        // });
    }); // end DOM ready
})(jQuery); // end jQuery




