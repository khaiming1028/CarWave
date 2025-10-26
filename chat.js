/**
 * Function to handle navigation.
 * Not used by the main bottom nav, but good to have for consistency
 * if you add other navigation elements.
 * @param {string} page - The name of the page to navigate to.
 */
function navigateTo(page) {
    // In a real application, you would navigate to the new page:
    window.location.href = page + '.html';
}

// You could add a function for the back button
function goBack() {
    // This will navigate to the previous page in the user's history
    history.back();
}

// Attach functions to the window object so they can be called from HTML
window.navigateTo = navigateTo;
window.goBack = goBack;
