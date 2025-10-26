/**
 * Function to handle navigation for the bottom bar.
 * @param {string} page - The name of the page to navigate to.
 */
function navigateTo(page) {
    // In a real application, you would navigate to the new page:
    if (page === 'leaderboard') {
        // Already on this page, do nothing or refresh
        window.location.href = 'leaderboard.html';
    } else {
        window.location.href = page + '.html';
    }
}

// Attach the function to the window object so it can be called from HTML
window.navigateTo = navigateTo;
