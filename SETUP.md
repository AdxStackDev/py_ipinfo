# 🚀 Quick Setup Guide

Follow these steps to get your IP Location Tracker running:

## Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

## Step 2: Get Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable **Maps JavaScript API**
4. Create credentials → API Key
5. Copy your API key

## Step 3: Configure API Key

Open `templates/index.html` and find line 241:
```html
<script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap"></script>
```

Replace `YOUR_API_KEY` with your actual Google Maps API key.

## Step 4: Run the Application

```bash
python ipinfo.py
```

You should see:
```
🚀 Starting Advanced IP Location Tracker...
📍 Open your browser to: http://localhost:5000
Press Ctrl+C to stop the server
```

## Step 5: Open in Browser

Navigate to: **http://localhost:5000**

## 🎉 That's it!

Click "My Location" to see your current IP location on the map!

---

## Troubleshooting

### Port Already in Use
If port 5000 is busy, edit `ipinfo.py` line 73:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Change to 5001 or any free port
```

### Map Not Loading
- Verify your API key is correct
- Check that Maps JavaScript API is enabled in Google Cloud Console
- Open browser console (F12) to see any error messages

### Dependencies Error
Make sure you have Python 3.8+ installed:
```bash
python --version
```

If issues persist, try:
```bash
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall
```
