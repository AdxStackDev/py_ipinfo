let map;
let marker;
let currentData = null;

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setupEventListeners();
    loadCurrentLocation();
});

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

function setupEventListeners() {
    const themeToggle = document.getElementById('themeToggle');
    const searchBtn = document.getElementById('searchBtn');
    const currentBtn = document.getElementById('currentBtn');
    const ipInput = document.getElementById('ipInput');
    const copyBtn = document.getElementById('copyBtn');

    themeToggle.addEventListener('click', toggleTheme);
    searchBtn.addEventListener('click', handleSearch);
    currentBtn.addEventListener('click', loadCurrentLocation);
    copyBtn.addEventListener('click', copyCoordinates);

    ipInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
}


async function loadCurrentLocation() {
    showLoader();
    hideError();

    try {
        const response = await fetch('/api/current');
        const data = await response.json();

        if (data.success) {
            currentData = data;
            displayData(data);
            updateMap(data.latitude, data.longitude, data.city);
        } else {
            showError(data.error || 'Failed to fetch location data');
        }
    } catch (error) {
        showError('Network error: Unable to connect to server');
    } finally {
        hideLoader();
    }
}

async function handleSearch() {
    const ipInput = document.getElementById('ipInput');
    const ipAddress = ipInput.value.trim();

    if (!ipAddress) {
        showError('Please enter an IP address');
        return;
    }

    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipPattern.test(ipAddress)) {
        showError('Please enter a valid IP address (e.g., 8.8.8.8)');
        return;
    }

    showLoader();
    hideError();

    try {
        const response = await fetch(`/api/lookup?ip=${encodeURIComponent(ipAddress)}`);
        const data = await response.json();

        if (data.success) {
            currentData = data;
            displayData(data);
            updateMap(data.latitude, data.longitude, data.city);
        } else {
            showError(data.error || 'Failed to lookup IP address');
        }
    } catch (error) {
        showError('Network error: Unable to connect to server');
    } finally {
        hideLoader();
    }
}

function displayData(data) {
    document.getElementById('ipAddress').textContent = data.ip;
    document.getElementById('city').textContent = data.city;
    document.getElementById('region').textContent = data.region;
    document.getElementById('country').textContent = data.country;
    document.getElementById('timezone').textContent = data.timezone;
    document.getElementById('isp').textContent = data.isp;
    document.getElementById('coordinates').textContent = data.location;
    document.getElementById('postal').textContent = data.postal;

    document.getElementById('infoSection').classList.remove('hidden');
    document.getElementById('mapSection').classList.remove('hidden');
    document.getElementById('copyBtn').classList.remove('hidden');
    animateCards();
}

function animateCards() {
    const cards = document.querySelectorAll('.info-card');
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.5s ease ${index * 0.05}s both`;
        }, 10);
    });
}

function initMap() {
    const defaultLocation = { lat: 0, lng: 0 };

    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 10,
        center: defaultLocation,
        styles: getMapStyles(),
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
    });

    marker = new google.maps.Marker({
        position: defaultLocation,
        map: map,
        animation: google.maps.Animation.DROP,
    });
}

function updateMap(lat, lng, title) {
    if (!map || !marker) {
        setTimeout(() => updateMap(lat, lng, title), 500);
        return;
    }

    const position = { lat: lat, lng: lng };

    map.setCenter(position);
    map.setZoom(12);
    marker.setPosition(position);
    marker.setAnimation(google.maps.Animation.BOUNCE);

    setTimeout(() => {
        marker.setAnimation(null);
    }, 2000);

    const infoWindow = new google.maps.InfoWindow({
        content: `<div style="padding: 8px; font-family: Inter, sans-serif;">
                    <h3 style="margin: 0 0 8px 0; color: #1a202c; font-size: 16px;">${title}</h3>
                    <p style="margin: 0; color: #4a5568; font-size: 14px;">Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}</p>
                  </div>`
    });

    marker.addListener('click', () => {
        infoWindow.open(map, marker);
    });
}

function getMapStyles() {
    const theme = document.documentElement.getAttribute('data-theme');

    if (theme === 'dark') {
        return [
            { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
            { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
            { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
            {
                featureType: "administrative.locality",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d59563" }],
            },
            {
                featureType: "poi",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d59563" }],
            },
            {
                featureType: "poi.park",
                elementType: "geometry",
                stylers: [{ color: "#263c3f" }],
            },
            {
                featureType: "poi.park",
                elementType: "labels.text.fill",
                stylers: [{ color: "#6b9a76" }],
            },
            {
                featureType: "road",
                elementType: "geometry",
                stylers: [{ color: "#38414e" }],
            },
            {
                featureType: "road",
                elementType: "geometry.stroke",
                stylers: [{ color: "#212a37" }],
            },
            {
                featureType: "road",
                elementType: "labels.text.fill",
                stylers: [{ color: "#9ca5b3" }],
            },
            {
                featureType: "road.highway",
                elementType: "geometry",
                stylers: [{ color: "#746855" }],
            },
            {
                featureType: "road.highway",
                elementType: "geometry.stroke",
                stylers: [{ color: "#1f2835" }],
            },
            {
                featureType: "road.highway",
                elementType: "labels.text.fill",
                stylers: [{ color: "#f3d19c" }],
            },
            {
                featureType: "transit",
                elementType: "geometry",
                stylers: [{ color: "#2f3948" }],
            },
            {
                featureType: "transit.station",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d59563" }],
            },
            {
                featureType: "water",
                elementType: "geometry",
                stylers: [{ color: "#17263c" }],
            },
            {
                featureType: "water",
                elementType: "labels.text.fill",
                stylers: [{ color: "#515c6d" }],
            },
            {
                featureType: "water",
                elementType: "labels.text.stroke",
                stylers: [{ color: "#17263c" }],
            },
        ];
    }

    return [];
}

function showLoader() {
    document.getElementById('loader').classList.remove('hidden');
    document.getElementById('infoSection').classList.add('hidden');
    document.getElementById('mapSection').classList.add('hidden');
}

function hideLoader() {
    document.getElementById('loader').classList.add('hidden');
}

function showError(message) {
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');

    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

function hideError() {
    document.getElementById('errorMsg').classList.add('hidden');
}

function copyCoordinates() {
    if (!currentData) return;

    const coords = currentData.location;
    navigator.clipboard.writeText(coords).then(() => {
        const copyBtn = document.getElementById('copyBtn');
        const originalText = copyBtn.innerHTML;

        copyBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Copied!
        `;

        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
    }).catch(err => {
        showError('Failed to copy coordinates');
    });
}

document.getElementById('themeToggle').addEventListener('click', () => {
    setTimeout(() => {
        if (map) {
            map.setOptions({ styles: getMapStyles() });
        }
    }, 100);
});
