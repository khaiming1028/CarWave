// add-money.js

// Go back to the wallet page
function goBack() {
    window.location.href = 'wallet.html'; 
}

// Bottom navigation
function navigateTo(page) {
    if (page === 'home') {
        window.location.href = 'home.html';
    } else {
        alert('Navigate to: ' + page);
        // window.location.href = page + '.html';
    }
}

// --- Form Logic ---
const amountInput = document.getElementById('topupAmount');
const quickButtons = document.querySelectorAll('.quick-btn');

// Event listener setup for quick buttons
quickButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Set input value
        amountInput.value = this.getAttribute('data-amount');
        // Update active state
        updateQuickButtons(amountInput.value);
    });
});

// Function to update the visual state of the quick buttons
function updateQuickButtons(currentAmount) {
    quickButtons.forEach(btn => {
        btn.classList.remove('selected');
        // Use parseFloat for accurate comparison
        if (parseFloat(btn.getAttribute('data-amount')) === parseFloat(currentAmount)) {
            btn.classList.add('selected');
        }
    });
}

// Function to handle the top-up submission
function processTopup() {
    const amount = amountInput.value;
    
    if (amount && parseFloat(amount) > 0) {
        const finalAmount = parseFloat(amount).toFixed(2);
        
        // Redirect to the success page, passing the amount in the URL
        window.location.href = 'success.html?amount=' + finalAmount;
        
    } else {
        alert('Please enter a valid amount.');
    }
}