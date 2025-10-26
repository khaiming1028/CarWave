// Toggle between User and Driver mode
const userDriverToggle = document.getElementById('userDriverToggle');
const userLabel = document.querySelector('.user-label');

userDriverToggle.addEventListener('change', function() {
    if (this.checked) {
        userLabel.textContent = 'DRIVER';
    } else {
        userLabel.textContent = 'USER';
    }
});


function openWallet() {
    window.location.href = 'wallet.html';
}
// Offer Ride button
function offerRide() {
 
     window.location.href = 'offer-ride.html';
}

// Find Ride button
function findRide() {
     window.location.href = 'find-ride.html';
}

// Bottom navigation
function navigateTo(page) {
    // Here you would navigate to different pages
     window.location.href = page + '.html';
    
    // Update active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
}

// Simulate real-time location update (optional)
function updateLocation() {
    // This would connect to geolocation API
    const locationAddress = document.querySelector('.location-address');
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                console.log('Location:', position.coords.latitude, position.coords.longitude);
                // You would reverse geocode this to get address
            },
            (error) => {
                console.log('Location error:', error);
            }
        );
    }
}

// Call on page load
updateLocation();