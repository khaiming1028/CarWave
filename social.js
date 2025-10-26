/**
 * Function to handle navigation for the bottom bar.
 * This should be the same function used in home.js for consistency.
 * @param {string} page - The name of the page to navigate to.
 */
function navigateTo(page) {
    // In a real application, you would navigate to the new page:
    if (page === 'social') {
        // Default to the chat page when clicking the social icon
        window.location.href = 'social-chat.html';
    } else {
        window.location.href = page + '.html';
    }

    // For this demonstration, we just show an alert.
    // alert('Navigate to: 's + page);
}

// Attach the function to the window object so it can be called from HTML
window.navigateTo = navigateTo;
