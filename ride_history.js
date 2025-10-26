/**
 * Function to handle navigation for the bottom bar.
 * In a real application, this would redirect the user to a new page.
 * @param {string} page - The name of the page to navigate to.
 */
function navigateTo(page) {
  
     window.location.href = page + '.html';


    // Visual update for the active nav item
    document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find the clicked item and set it active
    const target = event.target.closest('.nav-item');
    if (target) {
        target.classList.add('active');
    }
}

// Attach the function to the window object so it can be called from HTML
window.navigateTo = navigateTo;
