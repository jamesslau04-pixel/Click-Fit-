// script.js

// Booking system function
function bookSlot(date, time) {
    console.log(`Slot booked for ${date} at ${time}`);
}

// Form handling
document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const date = document.getElementById('dateInput').value;
    const time = document.getElementById('timeInput').value;
    bookSlot(date, time);
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll animations
window.addEventListener('scroll', function() {
    const scrolled = window.scrollY;
    const elements = document.querySelectorAll('.animate');
    elements.forEach(element => {
        if (scrolled + window.innerHeight >= element.offsetTop) {
            element.classList.add('visible');
        }
    });
});
