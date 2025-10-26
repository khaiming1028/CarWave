function callDriver() { 
    alert("Initiating call with driver (User 2)...");
}

function goToChat() {
    alert("Opening chat window...");
}

function navigateTo(page) { 
    console.log('Navigating to:', page); 
}

function startRatingCountdown() {
    const countdownTime = 5000; 

    console.log(`Starting ${countdownTime / 1000} second countdown to Rating Page...`);

    setTimeout(() => {
        console.log("Countdown finished. Navigating to rating page.");
        window.location.href = 'FR-rating-page.html'; 
    }, countdownTime);
}

startRatingCountdown();