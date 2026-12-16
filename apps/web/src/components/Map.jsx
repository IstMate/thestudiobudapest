import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';   // ← Make sure this is here

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const Map = () => {
  const position = [47.510070639184875, 19.07263836161263];

  const googleMapsLink = `https://www.google.com/maps?q=${position[0]},${position[1]}`;

  return (
    <MapContainer 
      center={position} 
      zoom={17} 
      scrollWheelZoom={false}
      className="w-full h-full rounded-3xl"   // ← Changed to h-full
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <Marker position={position}>
        <Popup>
          <div className="text-center min-w-[220px]">
            <strong className="text-[#d4af37] text-lg block">
              The Studio Pilates & Yoga
            </strong>
            <p className="text-sm mt-3 text-[#d4af37]">
              1068 Budapest, Benczúr utca 14.<br />
              VI. kerület
            </p>
            <a 
              href={googleMapsLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-[#d4af37] hover:bg-[#e8c96b] text-[#1c2215] px-6 py-2.5 rounded-full text-sm font-semibold transition-colors"
            >
              Open in Google Maps →
            </a>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default Map;