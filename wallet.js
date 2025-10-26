// Go back to previous page
function goBack() {
    window.location.href = 'home.html';
}

// Add money to wallet
function addMoney() {
    window.location.href = 'add-money.html';
}

// View all transactions
function viewAll() {
    window.location.href = 'transaction-history.html';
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