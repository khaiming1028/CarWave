/**
 * Function to handle navigation for the bottom bar.
 * @param {string} page - The name of the page to navigate to.
 */
function navigateTo(page) {
    // In a real application, you would navigate to the new page:
    if (page === 'rewards') {
        // Default to the tasks page when clicking the rewards icon
        window.location.href = 'rewards-tasks.html';
    } else {
        window.location.href = page + '.html';
    }

    // For this demonstration, we just show an alert.
    // alert('Navigate to: 's + page);
}

// Attach the function to the window object so it can be called from HTML
window.navigateTo = navigateTo;


/**
 * NEW FUNCTIONALITY:
 * Add click listeners to all Claim and Redeem buttons
 * to make them single-use.
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // Find all 'Claim' buttons
    const claimButtons = document.querySelectorAll('.claim-btn');
    claimButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Change text, disable, and add a class
            button.textContent = 'Claimed';
            button.disabled = true;
        });
    });

    // Find all 'Redeem' buttons (for the other tab)
    const redeemButtons = document.querySelectorAll('.redeem-btn');
    redeemButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Change text, disable, and add a class
            button.textContent = 'Redeemed';
            button.disabled = true;
        });
    });

});

