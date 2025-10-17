<!-- NAVBAR -->
function navbarFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
}

<!-- BANNER SLIDER -->
let slideIndex = 0;
showBannerSlides();

function showBannerSlides() {
  let i;
  let slides = document.getElementsByClassName("bannerSlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  slides[slideIndex-1].style.display = "block";
  setTimeout(showBannerSlides, 5000); // Change image every 2 seconds
}


// Validate Test Drive Form

function validateTestDriveForm() {
  let date = document.forms["testDriveForm"]["date"].value;
  let car = document.forms["testDriveForm"]["car"].value;
  let fname = document.forms["testDriveForm"]["fname"].value;
  let lname = document.forms["testDriveForm"]["lname"].value;
  let email = document.forms["testDriveForm"]["emailaddress"].value;
  if (fname == "") {
      alert("Please enter a first name.");
      return false;
  } else if (lname == "") {
      alert("Please enter a last name.");
      return false;
  } else if (email == "") {
      alert("Email address must be entered!");
      return false;
  } else if (date == "") {
      alert("Please select a date from the calendar!");
      return false;
  } else if (car == "") {
      alert("Please select a car from the menu.");
      return false;
  } else if (!(email.includes("@")) || !(email.includes("."))) {
      alert("Please enter a valid email address.");
      return false;
  } else {
      alert("Your test drive has been successfully booked.");
      return true;
  }
}

// Validate Newsletter Form

function validateNewsletterForm() {
  let fname = document.forms["newsletterForm"]["fname"].value;
  let lname = document.forms["newsletterForm"]["lname"].value;
  let email = document.forms["newsletterForm"]["emailaddress"].value;
  if (fname == "") {
      alert("Please enter a first name.");
      return false;
  } else if (lname == "") {
      alert("Please enter a last name.");
      return false;
  } else if (email == "") {
      alert("Email address must be entered!");
      return false;
  } else if (!(email.includes("@")) || !(email.includes("."))) {
      alert("Please enter a valid email address.");
      return false;
  } else {
      alert("Registration successful.");
      return true;
  }
}

// ACCESSIBLE MENU
$(document).ready(function(){
  $("#accessibility_menu").click(function(){
    $("#accessibility_panel").slideToggle("slow");
  });
});


// HIGH CONTRAST MODE
$(document).ready(function(){
  let mode = "full";
  let body = document.getElementsByTagName("BODY")[0];
  let logo = document.getElementById("logo");
  const stockList = document.querySelector(".stock_list");
  const reviews = document.querySelector(".reviews");
  const newsletter = document.querySelector(".newsletter");
  const gallery = document.querySelectorAll(".gallery");
  const links = document.querySelectorAll("a");

  $("#change_contrast").click(function(){
    if (mode == "full") {
        // alert("Nice");
        // BODY

        body.style.backgroundColor = "#000000";
        body.style.color = "#FFFFFF";

        logo.src = "photos/logo_hc.svg";

        if (stockList && reviews) {
            stockList.style.backgroundColor = "#000000";
            stockList.style.color = "#FFFFFF";
            reviews.style.backgroundColor = "#000000";
            reviews.style.color = "#FFFFFF";
            newsletter.style.backgroundColor = "#000000"
            newsletter.style.color = "#FFFFFF";
        }

        links.forEach(link => {
            link.style.color = "#FFFF00";
        });

        gallery.forEach(gallery => {
            gallery.style.backgroundColor = "#FFFFFF";
        });

        mode = "high";
    } else {
        // alert("Noice");

        body.style.backgroundColor = "#FFFFFF";
        body.style.color = "#000000";

        logo.src = "photos/logo_colour.svg";


        if (stockList && reviews) {
            stockList.style.backgroundColor = "#FF0000";
            stockList.style.color = "#000000";
            reviews.style.backgroundColor = "#FF0000"
            reviews.style.color = "#000000";
            newsletter.style.backgroundColor = "#cccccc"
            newsletter.style.color = "#000000";
        }

        links.forEach(link => {
            link.style.color = "unset";
        });

        gallery.forEach(gallery => {
            gallery.style.backgroundColor = "unset";
        });

        mode = "full";
    }
  });
});

// TEST DRIVE DAY PICKER
$( function() {
    $( "#datepicker" ).datepicker();
  } );

// TEST DRIVE DROP DOWN MENU
$( function() {
    $( "#car" ).selectmenu();
  } );
