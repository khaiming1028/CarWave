// Go back to previous page
function goBack() {
    window.history.back();
}

// Filter transactions
function filterTransactions(type) {
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Get all transaction items
    const transactions = document.querySelectorAll('.transaction-item');
    
    // Show/hide based on filter
    transactions.forEach(transaction => {
        const isRide = transaction.querySelector('.car-icon');
        const isTopup = transaction.querySelector('.wallet-icon');
        
        if (type === 'all') {
            transaction.style.display = 'flex';
        } else if (type === 'rides' && isRide) {
            transaction.style.display = 'flex';
        } else if (type === 'topup' && isTopup) {
            transaction.style.display = 'flex';
        } else {
            transaction.style.display = 'none';
        }
    });
    
    // Hide date sections if all transactions are hidden
    const dateSections = document.querySelectorAll('.date-section');
    dateSections.forEach(section => {
        const visibleItems = section.querySelectorAll('.transaction-item[style="display: flex;"]');
        if (visibleItems.length === 0) {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
        }
    });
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