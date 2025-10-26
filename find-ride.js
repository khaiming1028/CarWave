let currentDate = new Date();
let selectedDate = 17; // Default selected date

function renderCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const monthYear = document.getElementById('calendarMonth');
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Update month/year display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December'];
    monthYear.textContent = `${monthNames[month]} ${year}`;
    
    // Clear existing days (keep day labels)
    const dayLabels = calendarGrid.querySelectorAll('.calendar-day-label');
    calendarGrid.innerHTML = '';
    dayLabels.forEach(label => calendarGrid.appendChild(label));
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of the month
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Check if this is today
        if (year === today.getFullYear() && month === today.getMonth() && day === today.getDate()) {
            dayElement.classList.add('today');
        }
        
        // Check if this is selected date
        if (day === selectedDate) {
            dayElement.classList.add('selected');
        }
        
        dayElement.onclick = () => selectDate(day);
        calendarGrid.appendChild(dayElement);
    }
}

function selectDate(day) {
    selectedDate = day;
    renderCalendar();
}

function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

function goBack() {
    window.history.back();
}

function continueToNext() {
    const departure = document.getElementById('departureInput').value;
    const destination = document.getElementById('destinationInput').value;
    const time = document.getElementById('timeInput').value;
    const period = document.getElementById('periodInput').value;
    
    console.log('Booking Details:', {
        departure,
        destination,
        date: `${currentDate.getMonth() + 1}/${selectedDate}/${currentDate.getFullYear()}`,
        time: `${time} ${period}`
    });
    
    // Navigate to select driver page
    window.location.href = 'FR-select-driver.html';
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

// Initialize calendar on page load
renderCalendar();