function updateClock() {
    const now = new Date();

    // Time format: HH:MM:SS
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;

    // Date format: Month Day, Year
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);

    // Day of the week
    const dayOptions = { weekday: 'long' };
    document.getElementById('day').textContent = now.toLocaleDateString('en-US', dayOptions);
}

// Update every second
setInterval(updateClock, 1000);

// Initialize immediately
updateClock();
