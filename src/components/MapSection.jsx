import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { getCoordinatesFromZip } from '../utils/geocoding';

// Fix for default marker icon in React Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to update map center when position changes
function MapUpdater({ center }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, map.getZoom());
    }, [center, map]);
    return null;
}

const MapSection = () => {
    const [zipCode, setZipCode] = useState('');
    const [position, setPosition] = useState([37.7749, -122.4194]); // Default to San Francisco
    const [locationName, setLocationName] = useState('San Francisco, CA');
    const [error, setError] = useState('');

    const handleZipChange = async (e) => {
        const val = e.target.value;
        setZipCode(val);
        setError('');

        if (val.length === 5) {
            try {
                const coords = await getCoordinatesFromZip(val);
                setPosition([coords.lat, coords.lng]);
                setLocationName(`${coords.placeName}, ${coords.state}`);
            } catch (err) {
                setError('Zip code not found');
            }
        }
    };

    return (
        <div className="map-section">
            <div className="map-controls">
                <div className="input-group">
                    <label className="input-label">Find Location by Zip Code</label>
                    <input
                        type="text"
                        value={zipCode}
                        onChange={handleZipChange}
                        placeholder="Enter Zip Code"
                        maxLength={5}
                        className="input-field"
                    />
                    {error && <span className="error-message" style={{ color: 'red', fontSize: '0.8rem', marginTop: '5px', display: 'block' }}>{error}</span>}
                </div>
                <div className="location-display">
                    <strong>Current Location:</strong> {locationName}
                </div>
            </div>

            <div className="map-container-wrapper" style={{ height: '400px', width: '100%', marginTop: '20px', borderRadius: '8px', overflow: 'hidden' }}>
                <MapContainer center={position} zoom={13} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={position}>
                        <Popup>
                            {locationName}
                        </Popup>
                    </Marker>
                    <MapUpdater center={position} />
                </MapContainer>
            </div>
        </div>
    );
};

export default MapSection;
