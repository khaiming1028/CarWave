let currentRating = 0;
const starsContainer = document.getElementById('ratingStars');
const stars = starsContainer.querySelectorAll('.star');

// --- Core Rating Logic ---

// Function to update the star visuals based on a rating value
function updateStars(rating) {
    stars.forEach(star => {
        const starValue = parseInt(star.getAttribute('data-rating'));
        
        // Remove all previous state classes
        star.classList.remove('selected', 'hovered', 'selected-before');
        
        // Apply 'selected' class to stars up to the given rating
        if (starValue <= rating) {
            star.classList.add('selected');
        }
        
        // This is a CSS helper class not strictly needed with the current CSS, 
        // but can be used for more complex hover effects if needed.
        if (starValue < rating) {
            star.classList.add('selected-before');
        }
    });
}

// Event listener for clicking a star (locks in the rating)
stars.forEach(star => {
    star.addEventListener('click', (event) => {
        const ratingValue = parseInt(event.target.getAttribute('data-rating'));
        currentRating = ratingValue;
        updateStars(currentRating);
        console.log('Selected Rating: ' + currentRating);
    });
    
    // Optional: Add hover effect for previewing the rating
    star.addEventListener('mouseover', (event) => {
        const hoverValue = parseInt(event.target.getAttribute('data-rating'));
        // Temporarily highlight up to the hovered star
        stars.forEach(s => {
            const starValue = parseInt(s.getAttribute('data-rating'));
            s.classList.remove('hovered'); // Clear previous hover
            if (starValue <= hoverValue) {
                s.classList.add('hovered');
            }
        });
    });

    // Optional: Remove hover effect when mouse leaves the star container
    starsContainer.addEventListener('mouseout', () => {
        stars.forEach(s => {
            s.classList.remove('hovered'); // Remove temporary hover
        });
        // Re-apply the current selected rating
        updateStars(currentRating);
    });
});


// --- Button/Navigation Logic ---

function submitRating() {
    if (currentRating === 0) {
        alert('Please select a rating score before submitting!');
        return;
    }
    const feedback = document.querySelector('.feedback-textarea').value;
    window.location.href = 'thankyou.html'; 
}

function goHome() {
    // Navigate home if the user closes the modal
    window.location.href = 'home.html'; 
}

function navigateTo(page) {
    if (page === 'home') {
        window.location.href = 'home.html';
    } else {
        alert('Navigate to: ' + page);
    }
    
    // Update active state (this navigation is not active on this page, but kept for consistency)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
}