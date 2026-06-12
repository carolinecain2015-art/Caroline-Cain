// This file sends the user's question to Python and shows the AI response. 
const backendOrigin = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? (window.location.port === '5000' ? window.location.origin : 'http://127.0.0.1:5000')
    : 'http://127.0.0.1:5000';

async function askAI() { 
 const userInput = document.getElementById("userInput").value;  const responseBox = document.getElementById("responseBox"); 
 if (userInput.trim() === "") { 
 responseBox.innerText = "Please type a question first.";  return; 
 } 
 responseBox.innerText = "Thinking..."; 
 try { 
 const response = await fetch(`${backendOrigin}/ask`, { 
 method: "POST", 
 headers: { 
 "Content-Type": "application/json" 
 }, 
 body: JSON.stringify({ 
 message: userInput 
 }) 
 }); 
 const data = await response.json(); 
 responseBox.innerText = data.reply; 
 } catch (error) { 
 responseBox.innerText = "Something went wrong. Check that app.py is running."; 
 console.error(error); 
 } 
}

const userInput = document.getElementById("userInput");
if (userInput) {
    userInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            askAI();
        }
    });
}

const carousel = document.getElementById('reviewCarousel');
const prevButton = document.querySelector('.carousel-btn.prev');
const nextButton = document.querySelector('.carousel-btn.next');

if (carousel && prevButton && nextButton) {
    const scrollAmount = 340;

    const updateCarouselButtons = () => {
        const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
        const atStart = carousel.scrollLeft <= 0 || maxScrollLeft <= 0;
        const atEnd = carousel.scrollLeft >= maxScrollLeft - 5 || maxScrollLeft <= 0;

        if (atStart) {
            prevButton.classList.add('hidden');
        } else {
            prevButton.classList.remove('hidden');
        }

        if (atEnd) {
            nextButton.classList.add('hidden');
        } else {
            nextButton.classList.remove('hidden');
        }
    };

    prevButton.addEventListener('click', () => {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextButton.addEventListener('click', () => {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    carousel.addEventListener('scroll', updateCarouselButtons);
    window.addEventListener('resize', updateCarouselButtons);
    updateCarouselButtons();
}