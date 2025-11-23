# 🌍 Advanced IP Location Tracker

A stunning web application that provides real-time IP geolocation with Google Maps integration, featuring a beautiful dark/light theme toggle and premium UI design.

![IP Location Tracker](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-3.0+-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Features

- 🔍 **IP Lookup** - Search any IP address for detailed geolocation information
- 📍 **Current Location** - Automatically detect and display your current IP location
- 🗺️ **Google Maps Integration** - Interactive map with animated markers
- 🌓 **Theme Toggle** - Beautiful dark/light mode with localStorage persistence
- 🎨 **Premium UI** - Glassmorphism effects, smooth animations, and modern design
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Real-time Data** - Fetches live data from ipinfo.io API

## � Screenshots

### Light Mode
![IP Location Tracker - Light Mode](snaps/ui.png)

### Dark Mode
![IP Location Tracker - Dark Mode](snaps/dark_mode.png)

## �🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Google Maps API key (free tier available)

### Installation

1. **Clone or download the project**
   ```bash
   git clone https://github.com/AdxStackDev/py_ipinfo.git
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Google Maps API**
   - Get a free API key from [Google Cloud Console](https://console.cloud.google.com/)
   - Enable the "Maps JavaScript API"
   - Open `templates/index.html`
   - Replace `YOUR_API_KEY` with your actual API key on line 241:
     ```html
     <script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&callback=initMap"></script>
     ```

4. **Run the application**
   ```bash
   python ipinfo.py
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5000`
   - Enjoy! 🎉

## 📖 Usage

### View Your Current Location
1. Click the **"My Location"** button
2. Your IP information will be displayed with a map marker

### Lookup Any IP Address
1. Enter an IP address in the search box (e.g., `8.8.8.8`)
2. Click **"Lookup"** or press Enter
3. View detailed information and location on the map

### Toggle Theme
- Click the theme toggle button in the top-right corner
- Your preference is saved automatically

### Copy Coordinates
- Click the **"Copy"** button in the Coordinates card
- Paste the coordinates anywhere you need them

## 🛠️ Technology Stack

- **Backend**: Flask (Python web framework)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API**: ipinfo.io for geolocation data
- **Maps**: Google Maps JavaScript API
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
ip-location-tracker/
├── ipinfo.py              # Flask application (backend)
├── requirements.txt      # Python dependencies
├── templates/
│   └── index.html       # Main HTML template
└── static/
    ├── style.css        # Advanced CSS with themes
    └── script.js        # JavaScript functionality
```

## 🎨 Features Breakdown

### Backend (`ipinfo.py`)
- Flask web server with CORS support
- `/api/current` - Get current IP location
- `/api/lookup?ip=X.X.X.X` - Lookup specific IP
- Error handling and validation
- JSON API responses

### Frontend Features
- **Responsive Grid Layout** - Adapts to all screen sizes
- **Glassmorphism Cards** - Modern frosted glass effect
- **Smooth Animations** - Fade-in, slide-up, and hover effects
- **Theme System** - CSS custom properties for easy theming
- **Interactive Map** - Bouncing markers and info windows
- **Copy to Clipboard** - One-click coordinate copying

## 🌐 API Information

This application uses the [ipinfo.io](https://ipinfo.io) API for geolocation data. 

## 🔧 Customization

### Change Color Scheme
Edit the CSS custom properties in `static/style.css`:
```css
:root {
    --accent-primary: #667eea;  /* Change primary color */
    --accent-secondary: #764ba2; /* Change secondary color */
}
```

### Modify Map Styles
Update the `getMapStyles()` function in `static/script.js` to customize map appearance.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

If you have any questions or need help, feel free to open an issue.

---

**Made with ❤️ using Flask and Google Maps by ADX Developer**
