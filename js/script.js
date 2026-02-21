// JavaScript interactivity for Kayzen site

// Function to display the current date and time in UTC format
function displayDateTime() {
    const now = new Date();
    const utcDateTime = now.toISOString().replace('T', ' ').substring(0, 19);
    console.log(`Current Date and Time (UTC): ${utcDateTime}`);
    // Display the date and time on the webpage
    document.getElementById('utc-time').innerText = `Current Date and Time (UTC): ${utcDateTime}`;
}

// Call the function to display date and time
window.onload = displayDateTime;