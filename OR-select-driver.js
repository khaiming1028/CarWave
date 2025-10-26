let selectedDriverId = null;

function selectDriver(driverId, cardElement) {
    selectedDriverId = driverId;
    
    // Remove selected class from all cards
    document.querySelectorAll('.driver-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    cardElement.classList.add('selected');
    
    // Navigate to confirm pickup page after a short delay
    setTimeout(() => {
        window.location.href = 'OR-confirm-pickup.html?driver=' + driverId;
    }, 300);
}

function goBack() {
    window.history.back();
}

function navigateTo(page) {
    if (page === 'home') {
        window.location.href = 'home.html';
    } else {
        alert('Navigate to: ' + page);
    }
    
    // Update active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
}