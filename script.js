// script.js

// 1. Live System Clock Logic
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // '0' becomes '12'
    
    // Add leading zeros if numbers are single digits
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
    document.getElementById('clock').textContent = timeString;
}

// 2. Form Filter Engine Logic
function filterEngines() {
    const input = document.getElementById('engineSearch').value.toLowerCase();
    const engineCards = document.getElementsByClassName('engine-card');

    for (let i = 0; i < engineCards.length; i++) {
        const cardName = engineCards[i].getAttribute('data-name');
        
        // If the card dataset string includes the input characters, show it; else, hide it
        if (cardName.includes(input)) {
            engineCards[i].style.display = "block";
        } else {
            engineCards[i].style.display = "none";
        }
    }
}

// Initialize clock and cycle every second
setInterval(updateClock, 1000);
updateClock();