from flask import Flask, render_template, jsonify, request
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

def get_ip_info(ip_address=None):
    """Fetch IP information from ipinfo.io API"""
    try:
        if ip_address:
            url = f'https://ipinfo.io/{ip_address}/json'
        else:
            url = 'https://ipinfo.io/json'
        
        response = requests.get(url, timeout=5)
        response.raise_for_status()
        data = response.json()
        
        loc = data.get('loc', '0,0').split(',')
        
        return {
            'success': True,
            'ip': data.get('ip', 'N/A'),
            'city': data.get('city', 'N/A'),
            'region': data.get('region', 'N/A'),
            'country': data.get('country', 'N/A'),
            'location': data.get('loc', 'N/A'),
            'latitude': float(loc[0]) if len(loc) > 0 else 0,
            'longitude': float(loc[1]) if len(loc) > 1 else 0,
            'timezone': data.get('timezone', 'N/A'),
            'isp': data.get('org', 'N/A'),
            'postal': data.get('postal', 'N/A'),
            'hostname': data.get('hostname', 'N/A')
        }
    except requests.exceptions.RequestException as e:
        return {
            'success': False,
            'error': f'Network error: {str(e)}'
        }
    except Exception as e:
        return {
            'success': False,
            'error': f'Error: {str(e)}'
        }

@app.route('/')
def index():
    """Serve the main web interface"""
    return render_template('index.html')

@app.route('/api/current')
def get_current_location():
    """API endpoint to get current IP location"""
    return jsonify(get_ip_info())

@app.route('/api/lookup')
def lookup_ip():
    """API endpoint to lookup specific IP address"""
    ip_address = request.args.get('ip', '').strip()
    
    if not ip_address:
        return jsonify({
            'success': False,
            'error': 'IP address is required'
        }), 400
    
    return jsonify(get_ip_info(ip_address))

if __name__ == "__main__":
    print("Starting Advanced IP Location Tracker...")
    print("Open your browser to: http://localhost:5001")
    print("Press Ctrl+C to stop the server\n")
    app.run(debug=True, host='0.0.0.0', port=5001)
