// Grab the contact button and the popup elements
const contactButton = document.getElementById("contact");
const popup = document.getElementById("popup");
const closePopupButton = document.getElementById("close-popup");

// Add click event listener to the contact button
contactButton.addEventListener("click", function() {
    // Make the popup visible
    popup.style.display = "block";
});

// Add click event listener to close the popup
closePopupButton.addEventListener("click", function() {
    // Hide the popup
    popup.style.display = "none";
});