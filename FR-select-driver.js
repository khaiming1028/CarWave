let selectedDriverId = null;

function selectDriver(driverId, cardElement) {
    // 1. Deselect any previously selected card
    const currentlySelected = document.querySelector('.driver-card.selected');
    if (currentlySelected) {
        currentlySelected.classList.remove('selected');
        // Optional: Reset the "Select" button appearance if needed, though CSS handles the card
    }

    // 2. Select the new card
    cardElement.classList.add('selected');
    
    // 3. Store the selected driver ID
    selectedDriverId = driverId;

    // Optional: Log the selection to the console for debugging
    window.location.href = 'FR-prebooking.html';
}

function goBack() {
    history.back();
}

function navigateTo(page) {
    // Logic for bottom navigation (e.g., window.location.href = page + '.html')
    console.log('Navigating to:', page);
    // You would typically have logic here to change the view/page
}