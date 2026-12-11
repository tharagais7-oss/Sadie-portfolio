// ABOUT SECTION TABS

var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname) {

    for (let tablink of tablinks) {
        tablink.classList.remove("active-link");
    }

    for (let tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    event.currentTarget.classList.add("active-link");

    document.getElementById(tabname).classList.add("active-tab");
}


// MOBILE MENU

var sidemenu = document.getElementById("sidemenu");

function openmenu() {
    sidemenu.style.right = "0";
}

function closemenu() {
    sidemenu.style.right = "-200px";
}


// CLOSE MENU AFTER CLICK

document.querySelectorAll("#sidemenu a").forEach(function(link) {
    link.addEventListener("click", closemenu);
});


// CONTACT FORM

var form = document.forms["submit-to-google-sheet"];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for your message!");

    form.reset();
});