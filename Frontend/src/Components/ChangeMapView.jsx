import { useMap } from 'react-leaflet';
import { useEffect } from 'react';

const ChangeMapView = ({ latitude, longitude }) => {
  const map = useMap();
  useEffect(() => {
    if(latitude && longitude) {
      map.setView([latitude, longitude], 10);
    }
  }, [latitude, longitude, map]);
  
  return null;
};

export default ChangeMapView;