// Get driver info from URL parameter (e.g., driver=B)
const urlParams = new URLSearchParams(window.location.search);
const driverId = urlParams.get('driver');

// Driver and Trip data (Simplified for example)
const tripData = {
    'A': { 
        name: 'User A', 
        pickup: 'Gurney Plaza', 
        dropoff: 'Batu Ferringhi' 
    },
    'B': { 
        name: 'User B', 
        pickup: 'Lebuh Bukit Jambol, Inti College Penang', 
        dropoff: 'Jalan Tun Dr Awang, Setia Spice Arena' 
    },
    'C': { 
        name: 'User C', 
        pickup: 'Penang International Airport', 
        dropoff: 'Georgetown' 
    },
    'D': { 
        name: 'User D', 
        pickup: 'Tanjung Tokong', 
        dropoff: 'Mount Erskine' 
    }
};

// Update page with driver and trip info
if (driverId && tripData[driverId]) {
    const trip = tripData[driverId];
    document.querySelector('.driver-name').textContent = trip.name;
    document.getElementById('pickup-dropoff').textContent = trip.pickup + ' → ' + trip.dropoff;
} else {
    // Fallback in case no driver parameter is provided
    document.querySelector('.driver-name').textContent = 'User B';
    document.getElementById('pickup-dropoff').textContent = 'Lebuh Bukit Jambol, Inti College Penang → Jalan Tun Dr Awang, Setia Spice Arena';
}

function notifyArrived() {
    const driverName = tripData[driverId]?.name || 'Driver';
    window.location.href = 'OR-rating-system.html?driver=' + driverId;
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