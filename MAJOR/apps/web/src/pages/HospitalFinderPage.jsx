import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { MapPin, Phone, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Static DB of hospitals
const HOSPITALS = [
  { id: 1, name: "Ruby Hall Clinic", location: "Pune Station", lat: 18.5293, lng: 73.8761, type: "Private", phone: "020-66455100" },
  { id: 2, name: "Sassoon General Hospital", location: "Pune Station", lat: 18.5255, lng: 73.8739, type: "Government", phone: "020-26128000" },
  { id: 3, name: "YCM Hospital", location: "Pimpri", lat: 18.6223, lng: 73.8052, type: "Government", phone: "020-27422333" },
  { id: 4, name: "Jehangir Hospital", location: "Pune Station", lat: 18.5300, lng: 73.8770, type: "Private", phone: "020-66819999" },
  { id: 5, name: "Deenanath Mangeshkar", location: "Erandwane", lat: 18.5065, lng: 73.8293, type: "Private", phone: "020-40151000" },
  { id: 6, name: "Alandi Rural Hospital", location: "Alandi", lat: 18.6738, lng: 73.8975, type: "Government", phone: "108" },
];

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
};

const HospitalFinderPage = () => {
  const [userLoc, setUserLoc] = useState(null);
  const [sortedHospitals, setSortedHospitals] = useState(HOSPITALS);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLoc({ lat: latitude, lng: longitude });
        
        const mapped = HOSPITALS.map(h => ({
          ...h,
          distance: calculateDistance(latitude, longitude, h.lat, h.lng).toFixed(1)
        })).sort((a, b) => a.distance - b.distance);
        
        setSortedHospitals(mapped);
      });
    }
  }, []);

  return (
    <>
      <Helmet><title>Hospital Finder - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />
        <main className="flex-1 py-12 max-w-5xl mx-auto w-full px-4">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3 mb-2">
            <MapPin className="w-8 h-8 text-primary" /> Nearest Hospitals
          </h1>
          <p className="text-gray-600 mb-8">
            {userLoc ? "Hospitals sorted by distance from your current location." : "Showing default hospital list. Please allow location access for accurate distances."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedHospitals.map(h => (
              <div key={h.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-xl text-gray-900">{h.name}</h3>
                  {h.distance && <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-bold">{h.distance} km</span>}
                </div>
                <p className="text-gray-600 text-sm mb-1">{h.location}</p>
                <span className={`inline-block px-2 py-1 rounded text-xs font-bold w-fit mb-4 ${h.type === 'Government' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                  {h.type}
                </span>
                
                <div className="mt-auto pt-4 flex gap-2">
                  <a href={`tel:${h.phone}`} className="flex-1">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2">
                      <Phone className="w-4 h-4" /> Call
                    </Button>
                  </a>
                  <a href={`https://maps.google.com/?q=${h.lat},${h.lng}`} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="outline" className="w-full gap-2 text-gray-700">
                      <Navigation className="w-4 h-4" /> Directions
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HospitalFinderPage;