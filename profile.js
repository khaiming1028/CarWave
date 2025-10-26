// Function to copy the User ID to the clipboard
function copyUserId() {
    const userIdElement = document.getElementById('user-id-value');
    if (userIdElement && navigator.clipboard) {
        navigator.clipboard.writeText(userIdElement.textContent).then(() => {
            alert('User ID copied!');
        }).catch(err => {
            console.error('Could not copy text: ', err);
        });
    }
}

// Function to handle navigation (reusing logic from home.js)
function navigateTo(page) {
    window.location.href = page + '.html'; 

    // Visual update for the active nav item (if not navigating away)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    // Check if the clicked element is part of a nav-item and set it active
    const target = event.target.closest('.nav-item');
    if (target) {
        target.classList.add('active');
    }
}

// Attach functions to the window object so they can be called from HTML
window.copyUserId = copyUserId;
window.navigateTo = navigateTo;