import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import ChangeMapView from './ChangeMapView';

const pulseIcon = L.divIcon({
  className: 'relative',
  html: `<div class="flex items-center justify-center">
          <span class="absolute h-8 w-8 animate-ping rounded-full bg-blue-500/30"></span>
          <span class="relative h-3 w-3 rounded-full bg-blue-500 border-2 border-white shadow-xl"></span>
         </div>`,
  iconSize: [32, 32],
});

const MapRadar = ({ latitude, longitude, locationName }) => {
  const [activeLayer, setActiveLayer] = useState('precipitation_new');
  const [isPlaying, setIsPlaying] = useState(true);
  const position = [latitude, longitude];
  const API_KEY = 'YOUR_API_KEY';

  const layers = [
    { id: 'precipitation_new', label: 'Rain', color: 'text-blue-400' },
    { id: 'temp_new', label: 'Temp', color: 'text-orange-400' },
    { id: 'wind_new', label: 'Wind', color: 'text-teal-400' },
  ];

  return (
    <div className="relative w-full h-[500px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-slate-950 group">
      
      {/* Top Header: Location & Layer Switcher */}
      <div className="absolute top-6 inset-x-6 z-[1000] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl">
          <div className="flex items-center gap-2 mb-0.5">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Satellite Link</span>
          </div>
          <h3 className="text-lg font-bold text-white leading-tight">{locationName}</h3>
        </div>

        {/* Layer Switcher Pill */}
        <div className="flex p-1 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl">
          {layers.map((layer) => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                activeLayer === layer.id 
                ? 'bg-white/10 text-white shadow-lg' 
                : 'text-white/40 hover:text-white/70'
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] w-[90%] max-w-md">
        <div className="bg-black/60 backdrop-blur-3xl border border-white/20 p-3 rounded-2xl flex items-center gap-4">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="group/btn relative p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>
          
          <div className="flex-1 pr-2">
            {/* <div className="flex justify-between text-[9px] font-black text-white/30 mb-2 tracking-widest">
              <span>HD RADAR FEED</span>
              <span className={layers.find(l => l.id === activeLayer).color}>ACTIVE</span>
            </div> */}
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-blue-500 transition-all duration-[4000ms] linear ${isPlaying ? 'w-full' : 'w-0'}`}
              />
            </div>
          </div>
        </div>
      </div>

      <MapContainer
        center={position}
        zoom={7}
        zoomControl={false}
        className="w-full h-full grayscale-[30%] brightness-[90%]"
      >
        <ChangeMapView latitude={latitude} longitude={longitude} />

        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; CARTO'
        />
        
        {/* Dynamic Weather Layer */}
        <TileLayer
          key={activeLayer} // Key forces re-render when layer changes
          url={`https://tile.openweathermap.org/map/${activeLayer}/{z}/{x}/{y}.png?appid=${API_KEY}`}
          opacity={0.65}
          className={isPlaying ? "animate-pulse-subtle" : ""}
        />

        <Marker position={position} icon={pulseIcon} />
      </MapContainer>

      {/* Radial "Scanning" Overlay */}
      {isPlaying && (
        <div className="absolute inset-0 pointer-events-none z-[999] opacity-20 bg-[conic-gradient(from_0deg,transparent_45deg,rgba(59,130,246,0.3)_90deg,transparent_91deg)] animate-spin-slow origin-center scale-[2]" />
      )}
    </div>
  );
};

export default MapRadar;