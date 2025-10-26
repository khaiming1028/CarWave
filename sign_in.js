function handleContinue() {
    const email = document.getElementById('email').value;
    if (email && email.includes('@')) {
        // Redirect to home page
        window.location.href = 'home.html';
    } else {
        alert('Please enter a valid email address');
    }
}

function handleGoogleLogin() {
    // Redirect to home page
    window.location.href = 'home.html';
}

function handleAppleLogin() {
    // Redirect to home page
    window.location.href = 'home.html';
}

// Auto-focus email input
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('email').focus();
});