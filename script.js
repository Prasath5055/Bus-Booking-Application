// Sample bus data (in a real application, this would come from a backend API)
const busData = [
    {
        id: 1,
        operator: "Express Bus Co.",
        departure: "New York",
        destination: "Boston",
        departureTime: "08:00 AM",
        arrivalTime: "12:00 PM",
        duration: "4h",
        price: 25,
        seats: 45,
        busType: "AC Sleeper",
        amenities: ["WiFi", "USB Charging", "Reclining Seats"]
    },
    {
        id: 2,
        operator: "City Transit",
        departure: "New York",
        destination: "Boston",
        departureTime: "10:30 AM",
        arrivalTime: "02:30 PM",
        duration: "4h",
        price: 30,
        seats: 52,
        busType: "AC Deluxe",
        amenities: ["WiFi", "USB Charging", "Reclining Seats", "Snacks"]
    },
    {
        id: 3,
        operator: "Metro Express",
        departure: "New York",
        destination: "Boston",
        departureTime: "02:00 PM",
        arrivalTime: "06:00 PM",
        duration: "4h",
        price: 28,
        seats: 48,
        busType: "AC Sleeper",
        amenities: ["WiFi", "USB Charging"]
    },
    {
        id: 4,
        operator: "Express Bus Co.",
        departure: "Los Angeles",
        destination: "San Francisco",
        departureTime: "09:00 AM",
        arrivalTime: "02:00 PM",
        duration: "5h",
        price: 35,
        seats: 50,
        busType: "AC Deluxe",
        amenities: ["WiFi", "USB Charging", "Reclining Seats", "Entertainment"]
    },
    {
        id: 5,
        operator: "City Transit",
        departure: "Chicago",
        destination: "Detroit",
        departureTime: "11:00 AM",
        arrivalTime: "03:00 PM",
        duration: "4h",
        price: 20,
        seats: 55,
        busType: "AC Sleeper",
        amenities: ["WiFi", "USB Charging"]
    }
];

// Global variables
let selectedBus = null;
let currentBookings = JSON.parse(localStorage.getItem('bookings')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
    
    // Load existing bookings
    loadBookings();
});

// Scroll to booking section
function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Search for available buses
function searchBuses() {
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const date = document.getElementById('date').value;
    const passengers = document.getElementById('passengers').value;

    if (!from || !to || !date || !passengers) {
        alert('Please fill in all fields');
        return;
    }

    // Filter buses based on search criteria
    const filteredBuses = busData.filter(bus => 
        bus.departure.toLowerCase().includes(from.toLowerCase()) &&
        bus.destination.toLowerCase().includes(to.toLowerCase())
    );

    if (filteredBuses.length === 0) {
        alert('No buses found for the selected route. Please try different cities.');
        return;
    }

    displayBusResults(filteredBuses);
    document.getElementById('results').style.display = 'block';
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

// Display bus search results
function displayBusResults(buses) {
    const resultsContainer = document.getElementById('bus-results');
    resultsContainer.innerHTML = '';

    buses.forEach(bus => {
        const busCard = document.createElement('div');
        busCard.className = 'bus-card';
        busCard.innerHTML = `
            <div class="bus-info">
                <h4>${bus.operator}</h4>
                <p><strong>${bus.departure}</strong> → <strong>${bus.destination}</strong></p>
                <p>${bus.departureTime} - ${bus.arrivalTime} (${bus.duration})</p>
                <p>Bus Type: ${bus.busType}</p>
                <p>Amenities: ${bus.amenities.join(', ')}</p>
            </div>
            <div class="bus-price">
                <div class="price-amount">$${bus.price}</div>
                <p>per person</p>
                <button class="book-seat-btn" onclick="openBookingModal(${bus.id})">
                    Book Seat
                </button>
            </div>
        `;
        resultsContainer.appendChild(busCard);
    });
}

// Open booking modal
function openBookingModal(busId) {
    selectedBus = busData.find(bus => bus.id === busId);
    if (!selectedBus) return;

    const modal = document.getElementById('booking-modal');
    const modalBusDetails = document.getElementById('modal-bus-details');
    const passengerInputs = document.getElementById('passenger-inputs');

    // Display bus details
    modalBusDetails.innerHTML = `
        <div class="bus-card">
            <div class="bus-info">
                <h4>${selectedBus.operator}</h4>
                <p><strong>${selectedBus.departure}</strong> → <strong>${selectedBus.destination}</strong></p>
                <p>${selectedBus.departureTime} - ${selectedBus.arrivalTime} (${selectedBus.duration})</p>
                <p>Bus Type: ${selectedBus.busType}</p>
            </div>
            <div class="bus-price">
                <div class="price-amount">$${selectedBus.price}</div>
                <p>per person</p>
            </div>
        </div>
    `;

    // Generate passenger input fields
    const numPassengers = parseInt(document.getElementById('passengers').value);
    passengerInputs.innerHTML = '';
    
    for (let i = 1; i <= numPassengers; i++) {
        const passengerDiv = document.createElement('div');
        passengerDiv.className = 'passenger-input';
        passengerDiv.innerHTML = `
            <h4>Passenger ${i}</h4>
            <label for="name${i}">Full Name:</label>
            <input type="text" id="name${i}" placeholder="Enter full name" required>
            <label for="age${i}">Age:</label>
            <input type="number" id="age${i}" placeholder="Enter age" min="1" max="120" required>
            <label for="gender${i}">Gender:</label>
            <select id="gender${i}" required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
            </select>
        `;
        passengerInputs.appendChild(passengerDiv);
    }

    modal.style.display = 'block';
}

// Close booking modal
function closeModal() {
    document.getElementById('booking-modal').style.display = 'none';
    selectedBus = null;
}

// Confirm booking
function confirmBooking() {
    if (!selectedBus) return;

    const numPassengers = parseInt(document.getElementById('passengers').value);
    const passengers = [];
    let isValid = true;

    // Collect passenger information
    for (let i = 1; i <= numPassengers; i++) {
        const name = document.getElementById(`name${i}`).value.trim();
        const age = document.getElementById(`age${i}`).value;
        const gender = document.getElementById(`gender${i}`).value;

        if (!name || !age || !gender) {
            isValid = false;
            break;
        }

        passengers.push({ name, age, gender });
    }

    if (!isValid) {
        alert('Please fill in all passenger details');
        return;
    }

    // Create booking object
    const booking = {
        id: Date.now(),
        bus: selectedBus,
        passengers: passengers,
        totalAmount: selectedBus.price * numPassengers,
        bookingDate: new Date().toLocaleDateString(),
        journeyDate: document.getElementById('date').value,
        status: 'Confirmed'
    };

    // Add to bookings
    currentBookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(currentBookings));

    // Close modal and show confirmation
    closeModal();
    alert(`Booking confirmed! Your booking ID is: ${booking.id}\nTotal amount: $${booking.totalAmount}`);
    
    // Update bookings display
    loadBookings();
}

// Load and display existing bookings
function loadBookings() {
    // This function would be used to display bookings in a separate section
    // For now, we'll just store them in localStorage
    console.log('Current bookings:', currentBookings);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('booking-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Add smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add some sample cities for better user experience
const sampleCities = [
    'New York', 'Boston', 'Los Angeles', 'San Francisco', 
    'Chicago', 'Detroit', 'Miami', 'Orlando', 'Seattle', 'Portland'
];

// Auto-complete functionality for city inputs
document.getElementById('from').addEventListener('input', function() {
    const input = this.value.toLowerCase();
    if (input.length > 0) {
        const suggestions = sampleCities.filter(city => 
            city.toLowerCase().includes(input)
        );
        // You could implement a dropdown with these suggestions
    }
});

document.getElementById('to').addEventListener('input', function() {
    const input = this.value.toLowerCase();
    if (input.length > 0) {
        const suggestions = sampleCities.filter(city => 
            city.toLowerCase().includes(input)
        );
        // You could implement a dropdown with these suggestions
    }
}); 