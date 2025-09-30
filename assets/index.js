window.onload = function () {
  // Time variables
  let minutes = 0;
  let seconds = 0;
  let milliseconds = 0;

  // DOM element references
  const appendMinutes = document.querySelector('#minutes');
  const appendSeconds = document.querySelector('#seconds');
  const appendMilliseconds = document.querySelector('#milliseconds');
  const startBtn = document.querySelector('#startBtn');
  const stopBtn = document.querySelector('#stopBtn');
  const resetBtn = document.querySelector('#resetBtn');
  const lapBtn = document.querySelector('#lapBtn');
  const lapsList = document.querySelector('#laps');
  const themeToggle = document.querySelector('#themeToggle');

  let interval; // For setInterval reference

  /**
   * Update stopwatch display logic
   */
  const startTimer = () => {
    milliseconds++;

    // Update milliseconds
    if (milliseconds <= 9) {
      appendMilliseconds.innerHTML = '0' + milliseconds;
    } else {
      appendMilliseconds.innerHTML = milliseconds;
    }

    // Roll over to seconds
    if (milliseconds > 99) {
      seconds++;
      appendSeconds.innerHTML = seconds <= 9 ? '0' + seconds : seconds;
      milliseconds = 0;
      appendMilliseconds.innerHTML = '00';
    }

    // Roll over to minutes
    if (seconds > 59) {
      minutes++;
      appendMinutes.innerHTML = minutes <= 9 ? '0' + minutes : minutes;
      seconds = 0;
      appendSeconds.innerHTML = '00';
    }
  };

  /**
   * Start button: starts/resumes the stopwatch
   */
  startBtn.onclick = () => {
    clearInterval(interval);
    interval = setInterval(startTimer, 10); // 10 ms = 0.01s
  };

  /**
   * Stop button: pauses the stopwatch
   */
  stopBtn.onclick = () => {
    clearInterval(interval);
  };

  /**
   * Reset button: clears stopwatch & laps
   */
  resetBtn.onclick = () => {
    clearInterval(interval);
    minutes = seconds = milliseconds = 0;

    // Reset display
    appendMinutes.innerHTML = '00';
    appendSeconds.innerHTML = '00';
    appendMilliseconds.innerHTML = '00';

    // Clear laps
    lapsList.innerHTML = '';
  };

  /**
   * Lap button: records current time
   */
  lapBtn.onclick = () => {
    const lapTime = `${appendMinutes.innerHTML}:${appendSeconds.innerHTML}:${appendMilliseconds.innerHTML}`;
    const li = document.createElement('li');
    li.textContent = `Lap ${lapsList.children.length + 1}: ${lapTime}`;
    lapsList.appendChild(li);
  };

  /**
   * Theme toggle: switches light/dark mode
   */
  themeToggle.onclick = () => {
    document.body.classList.toggle('dark');

    // Update toggle button text
    if (document.body.classList.contains('dark')) {
      themeToggle.textContent = '☀️ Light Mode';
    } else {
      themeToggle.textContent = '🌙 Dark Mode';
    }
  };
};
