let startTime, updatedTime, difference, timerInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const laps = document.getElementById('laps');
const beep = document.getElementById('beep');
const themeToggle = document.getElementById('themeToggle');

function formatTime(ms) {
  const hours = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}.${centiseconds}`;
}

function updateDisplay(ms) {
  const [hms, cs] = formatTime(ms).split('.');
  display.innerHTML = `<span>${hms}</span><span>.${cs}</span>`;
}

startBtn.addEventListener('click', () => {
  beep.play();
  if (!running) {
    startTime = Date.now() - (difference || 0);
    timerInterval = setInterval(() => {
      updatedTime = Date.now();
      difference = updatedTime - startTime;
      updateDisplay(difference);
    }, 10);
    running = true;
    startBtn.textContent = 'Pause';
  } else {
    clearInterval(timerInterval);
    running = false;
    startBtn.textContent = 'Start';
  }
});

lapBtn.addEventListener('click', () => {
  if (running) {
    beep.play();
    lapCount++;
    const lapTime = formatTime(difference);
    const li = document.createElement('li');
    li.textContent = `Lap ${lapCount}: ${lapTime}`;
    laps.appendChild(li);
  }
});

resetBtn.addEventListener('click', () => {
  beep.play();
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  lapCount = 0;
  updateDisplay(0);
  laps.innerHTML = '';
  startBtn.textContent = 'Start';
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light')
    ? 'Switch to Dark Theme'
    : 'Switch to Light Theme';
});

updateDisplay(0);
