let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timerIntervalID = null; // Keeps track of the active interval loop instance

// DOM element selections
const minDisplay = document.getElementById('minutes');
const secDisplay = document.getElementById('seconds');
const msDisplay = document.getElementById('ms');

const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

// Core Calculation and UI update routine
function runChronometer() {
    milliseconds++;

    if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
    }
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    // Helper string conversion formatting (adds a leading '0' if number is single digit)
    minDisplay.innerText = minutes < 10 ? "0" + minutes : minutes;
    secDisplay.innerText = seconds < 10 ? "0" + seconds : seconds;
    msDisplay.innerText = milliseconds < 10 ? "0" + milliseconds : milliseconds;
}

// Operational Event Triggers
startBtn.addEventListener('click', () => {
    // Prevent creating duplicate independent interval threads
    if (timerIntervalID !== null) return;

    // Fire the calculation loop every 10 milliseconds
    timerIntervalID = setInterval(runChronometer, 10);
    
    // Toggle state properties smoothly
    startBtn.disabled = true;
});

pauseBtn.addEventListener('click', () => {
    // Clear out the active runtime memory address thread
    clearInterval(timerIntervalID);
    timerIntervalID = null;
    
    // Enable the start button again
    startBtn.disabled = false;
});

resetBtn.addEventListener('click', () => {
    // Kill any active intervals completely
    clearInterval(timerIntervalID);
    timerIntervalID = null;

    // Wipe global values back to zero baseline positions
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    // Hard reset UI display values back to double-zero strings
    minDisplay.innerText = "00";
    secDisplay.innerText = "00";
    msDisplay.innerText = "00";

    startBtn.disabled = false;
});