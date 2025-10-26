// Get driver info from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const driverId = urlParams.get('driver');

// Driver data
const drivers = {
    'A': { name: 'User A', rating: '4.2', bio: 'Professional driver', commission: '2.00', points: '15' },
    'B': { name: 'User B', rating: '4.9', bio: 'Busy everyday!', commission: '2.00', points: '15' },
    'C': { name: 'User C', rating: '4.0', bio: 'Friendly driver', commission: '2.00', points: '15' },
    'D': { name: 'User D', rating: '4.7', bio: 'Safe and reliable', commission: '2.00', points: '15' }
};

// Update page with driver info
if (driverId && drivers[driverId]) {
    const driver = drivers[driverId];
    document.querySelector('.driver-name').textContent = driver.name;
    document.querySelector('.driver-rating').textContent = '⭐ ' + driver.rating;
    document.querySelector('.info-value').textContent = driver.bio;
    document.querySelector('.info-label2').textContent = 'Net Commission: RM ' + driver.commission;
    document.querySelector('.info-sublabel').textContent = 'Earn Point after pick-up: ' + driver.points + 'pts';
}

function confirmPickup() {
    // Pass the driver parameter to the arrive page
    window.location.href = 'OR-arrive.html?driver=' + driverId;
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