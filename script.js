// geeft aan dat de like knop geactiveerd is //
function like() {
    alert("Geliked!");
}
// aantal foto's op voorpagina die in de slide komen //
let pictures = [
    "images/Voorpagina.jpg",
    "images/Voorpagina1.jpg",
    "images/Voorpagina2.jpg",
    "images/Voorpagina3.jpg",
    "images/Voorpagina4.jpg",
];
// zorgt ervoor dat de foto's naar volgende en vorrige slide kunnen op de voorpagina //
let currentPicture = 0;

function nextHomeSlide() {
    currentPicture++;

    if (currentPicture >= pictures.length) {
        currentPicture = 0;
    }

    document.getElementById("slide").src = pictures[currentPicture];
}

function previousHomeSlide() {
    currentPicture--;

    if (currentPicture < 0) {
        currentPicture = pictures.length - 1;
    }

    document.getElementById("slide").src = pictures[currentPicture];
}
// invullen van x in de search bar en dat er een melding komt van dat je iets hebt gezocht. //
function searchWebsite() {

    let searchText = document.getElementById("searchInput").value;

    if (searchText == "") {
        alert("Please enter something to search!");
    } else {
        alert("You searched for: " + searchText);
    }
// zorgt ervoor dat je iets kan zoeken door op enter te drukken in de search bar //
}
function searchEnter(event) {

    if (event.key == "Enter") {
        searchWebsite();
    }

}
// je krijgt deze alert te zien als je op send message drukt //
function sendMessage(event) {

    event.preventDefault();

    alert("Your message has been sent!");

}

//foto's voor destinations html pagina //
const slides = [
    [
        "Images/Trip1/Destinations1.1.png",
        "Images/Trip1/Destinations1.2.png",
        "Images/Trip1/Destinations1.3.png",
        "Images/Trip1/Destinations1.4.png",
        "Images/Trip1/Destinations1.5.jpg",
        "Images/Trip1/Destinations1.6.jpg",
        "Images/Trip1/Destinations1.7.jpg",
    ],
    [
        "Images/Trip2/Destinations2.1.png",
        "Images/Trip2/Destinations2.2.png",
        "Images/Trip2/Destinations2.3.jpg",
        "Images/Trip2/Destinations2.4.jpg",
        "Images/Trip2/Destinations2.5.jpg",
        "Images/Trip2/Destinations2.6.jpg",
        "Images/Trip2/Destinations2.7.jpg",
        "Images/Trip2/Destinations2.8.jpg",
        "Images/Trip2/Destinations2.9.jpg",
        "Images/Trip2/Destinations2.10.jpg",
    ],
    [
        "Images/Trip3/Destinations3.1.png",
        "Images/Trip3/Destinations3.2.png",
        "Images/Trip3/Destinations3.3.jpg",
        "Images/Trip3/Destinations3.4.jpg",
        "Images/Trip3/Destinations3.5.jpg",
        "Images/Trip3/Destinations3.6.jpg",
    ],
    [
        "Images/Trip4/Destinations4.1.png",
        "Images/Trip4/destinations4.2.png",
        "Images/Trip4/destinations4.3.jpg",
        "Images/Trip4/destinations4.4.jpg",
        "Images/Trip4/destinations4.5.jpg",
    ],
];

let currentSlide = [0, 0, 0, 0];


function nextDestinationsSlide(slideshowNumber) {
    currentSlide[slideshowNumber]++;

    if (currentSlide[slideshowNumber] >= slides[slideshowNumber].length) {
        currentSlide[slideshowNumber] = 0;
    }

    updateSlide(slideshowNumber);
}


function previousDestinationsSlide(slideshowNumber) {
    currentSlide[slideshowNumber]--;

    if (currentSlide[slideshowNumber] < 0) {
        currentSlide[slideshowNumber] = slides[slideshowNumber].length - 1;
    }

    updateSlide(slideshowNumber);
}


function updateSlide(slideshowNumber) {
    const slideshow = document.querySelectorAll(".fotos")[slideshowNumber];
    const image = slideshow.querySelector(".voorstelling");

    image.src = slides[slideshowNumber][currentSlide[slideshowNumber]];
}

// de nav lijst knop voor mobiele en tablet versie //

function toggleMenu() {
    document.getElementById("nav-menu").classList.toggle("show");
}
