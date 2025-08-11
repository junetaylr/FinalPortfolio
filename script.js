// Create cursor element
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

// Track mouse movement
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Show circle on hover for links & sections
const hoverTargets = document.querySelectorAll('a, section, button, .intro-text, .contact-section');

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-active'); // Hide default cursor
        cursor.style.opacity = 1; // Show circle
    });

    target.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-active'); // Show default cursor
        cursor.style.opacity = 0; // Hide circle
    });
});

// Rotating "Hello" text in 5 languages
const helloElement = document.querySelector('.hello-text');
const greetings = ["Hello", "Hola", "你好", "Hallo", "Bonjour"];
let greetIndex = 0;

function changeGreeting() {
    helloElement.textContent = greetings[greetIndex];
    greetIndex = (greetIndex + 1) % greetings.length;
}
changeGreeting(); // initial
setInterval(changeGreeting, 2000); // change every 2 seconds

// Scroll to top when clicking "june"
document.getElementById('scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});




