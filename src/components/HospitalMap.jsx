// src/components/HospitalMap.jsx
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for Leaflet default icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function RecenterMap({ coords }) {
  const map = useMap();
  if (coords) map.setView(coords, 14);
  return null;
}

const HospitalMap = ({ isUrdu, urduFont }) => {
  const [hospitals, setHospitals] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const findHospitals = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      setUserLocation([latitude, longitude]);

      const query = `[out:json];(node["amenity"~"hospital|clinic"](around:5000,${latitude},${longitude});way["amenity"~"hospital|clinic"](around:5000,${latitude},${longitude}););out center;`;
      const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        setHospitals(data.elements);
      } catch (err) {
        console.error("Map Error:", err);
      } finally {
        setLoading(false);
      }
    }, () => {
      alert("Please allow location access to find nearby hospitals.");
      setLoading(false);
    });
  };

  return (
    <div className="w-full">
      {!userLocation ? (
        <button 
          onClick={findHospitals}
          className="w-full flex items-center justify-center gap-2 bg-white border-2 border-blue-100 hover:border-blue-600 text-blue-600 py-3 rounded-xl font-semibold transition-all hover:bg-blue-50 shadow-sm"
          style={urduFont}
        >
          📍 {loading ? (isUrdu ? "تلاش کر رہا ہے..." : "Locating...") : (isUrdu ? "قریبی ہسپتال تلاش کریں" : "Find Nearby Hospital")}
        </button>
      ) : (
        <div className="rounded-2xl border-2 border-slate-200 overflow-hidden shadow-inner h-80 w-full relative">
           <MapContainer center={userLocation} zoom={13} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <RecenterMap coords={userLocation} />
            
            <Marker position={userLocation}>
              <Popup>{isUrdu ? "آپ یہاں ہیں" : "You are here"}</Popup>
            </Marker>

            {hospitals.map((hosp) => (
              <Marker 
                key={hosp.id} 
                position={[hosp.lat || hosp.center.lat, hosp.lon || hosp.center.lon]}
              >
                <Popup>
                  <div className={isUrdu ? "text-right" : ""}>
                    <strong className="text-blue-700">{hosp.tags.name || (isUrdu ? "ہسپتال" : "Hospital")}</strong>
                    <p className="text-xs text-slate-500 m-0">{isUrdu ? "طبی سہولت" : "Medical Facility"}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}
    </div>
  );
};

export default HospitalMap;