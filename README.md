# Bus Booking Application

A modern, responsive web application for booking bus tickets with a beautiful user interface and comprehensive functionality.

## Features

### 🚌 **Core Functionality**
- **Search & Book**: Search for buses between cities with date and passenger selection
- **Real-time Results**: View available buses with detailed information
- **Booking System**: Complete booking process with passenger details
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### 🎨 **User Interface**
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Hero Section**: Eye-catching landing page with call-to-action
- **Interactive Elements**: Hover effects, smooth animations, and transitions
- **Color Scheme**: Professional blue-purple gradient theme

### 📱 **Responsive Features**
- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Easy navigation on mobile devices
- **Flexible Layout**: Grid-based responsive design

### 🔧 **Technical Features**
- **Local Storage**: Bookings are saved locally in the browser
- **Form Validation**: Comprehensive input validation
- **Dynamic Content**: JavaScript-powered interactive elements
- **Cross-Browser**: Compatible with all modern browsers

## File Structure

```
bus-booking-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation file
```

## How to Use

### 1. **Getting Started**
- Open `index.html` in your web browser
- The application will load with a beautiful hero section

### 2. **Searching for Buses**
- Navigate to the booking section
- Enter departure city (e.g., "New York")
- Enter destination city (e.g., "Boston")
- Select journey date
- Choose number of passengers
- Click "Search Buses"

### 3. **Booking Process**
- View available buses from search results
- Click "Book Seat" on your preferred bus
- Fill in passenger details for each traveler
- Confirm booking to receive confirmation

### 4. **Navigation**
- **Home**: Landing page with hero section
- **Routes**: Popular bus routes and pricing
- **Features**: Why choose the service
- **My Bookings**: View your confirmed bookings

## Sample Cities

The application includes sample data for these popular routes:
- New York → Boston
- Los Angeles → San Francisco
- Chicago → Detroit
- Miami → Orlando

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Customization

### Adding New Routes
Edit the `busData` array in `script.js` to add new bus routes:

```javascript
{
    id: 6,
    operator: "Your Bus Company",
    departure: "City A",
    destination: "City B",
    departureTime: "09:00 AM",
    arrivalTime: "02:00 PM",
    duration: "5h",
    price: 40,
    seats: 50,
    busType: "AC Deluxe",
    amenities: ["WiFi", "USB Charging", "Reclining Seats"]
}
```

### Styling Changes
Modify `styles.css` to customize:
- Color scheme
- Typography
- Layout spacing
- Animations

## Future Enhancements

- **Backend Integration**: Connect to real bus APIs
- **Payment Gateway**: Online payment processing
- **User Accounts**: User registration and login
- **Booking History**: Detailed booking management
- **Email Notifications**: Booking confirmations
- **Real-time Updates**: Live bus tracking

## Running the Application

1. **Simple Method**: Double-click `index.html` to open in your default browser
2. **Local Server**: Use a local development server for better performance:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access**: Open `http://localhost:8000` in your browser

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons and visual elements
- **Responsive Design**: Mobile-first approach

## Support

For questions or issues:
- Check the browser console for any JavaScript errors
- Ensure all files are in the same directory
- Verify your browser supports modern web standards

## License

This project is open source and available under the MIT License.

---

**Enjoy your bus booking experience! 🚌✨** 