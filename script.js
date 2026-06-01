const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const form = document.querySelector('contactform');
form.addEventListener('submit', 
    function(event) {
        event.preventDefault();
        alert("Message Sent Successfully!");
        form.reset();
    }
);