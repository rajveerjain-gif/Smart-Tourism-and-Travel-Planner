import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { DestinationCard } from '../components/DestinationCard';

import tajMahalImg from '../assets/taj_mahal.jpg';
import houseboatImg from '../assets/houseboat.jpg';
import hawaMahalImg from '../assets/hawa_mahal.jpg';
import varanasiImg from '../assets/varanasi.jpg';
import ladakhImg from '../assets/ladakh.jpg';
import valleyOfFlowersImg from '../assets/valley_of_flowers.jpg';
import goldenTempleImg from '../assets/golden_temple.jpg';
import dalLakeImg from '../assets/dal_lake.jpg';
import munnarImg from '../assets/munnar.jpg';
import maduraiImg from '../assets/madurai.jpg';
import hampiImg from '../assets/hampi.jpg';
import ootyTrainImg from '../assets/ooty_train.jpg';
import rootBridgesImg from '../assets/root_bridges.jpg';
import kazirangaImg from '../assets/kaziranga.jpg';
import tsomgoLakeImg from '../assets/tsomgo_lake.jpg';
import konarkImg from '../assets/konark.jpg';
import rannOfKutchImg from '../assets/rann_of_kutch.jpg';
import ajantaCavesImg from '../assets/ajanta_caves.jpg';
import jaisalmerImg from '../assets/jaisalmer.jpg';
import girLionImg from '../assets/gir_lion.jpg';
import goaBeachImg from '../assets/goa_beach.jpg';
import sundarbansImg from '../assets/sundarbans.jpg';
import khajurahoImg from '../assets/khajuraho.jpg';
import chitrakoteFallsImg from '../assets/chitrakote_falls.jpg';

export const CatalogGrid = () => {
  const { addToItinerary, itinerary } = useTravel();
  const [activeRegion, setActiveRegion] = useState('All');

  const destinationDataset = [
    { id: 401, title: 'The Taj Mahal, Agra', region: 'North India', price: 14500, rating: 4.9, avatar: tajMahalImg },
    { id: 402, title: 'Houseboat Charter, Alleppey', region: 'South India', price: 18200, rating: 4.8, avatar: houseboatImg },
    { id: 403, title: 'Hawa Mahal Circuit, Jaipur', region: 'North India', price: 8500, rating: 4.6, avatar: hawaMahalImg },
    { id: 404, title: 'Varanasi Ghat Spiritual Cruise', region: 'North India', price: 4200, rating: 4.9, avatar: varanasiImg },
    { id: 407, title: 'Pangong Tso Exploration, Ladakh', region: 'North India', price: 16500, rating: 4.9, avatar: ladakhImg },
    { id: 408, title: 'Valley of Flowers Trek, Uttarakhand', region: 'North India', price: 13200, rating: 4.7, avatar: valleyOfFlowersImg },
    { id: 409, title: 'Golden Temple Divine Circuit, Amritsar', region: 'North India', price: 3500, rating: 5.0, avatar: goldenTempleImg },
    { id: 410, title: 'Dal Lake Luxury Shikara, Srinagar', region: 'North India', price: 9800, rating: 4.8, avatar: dalLakeImg },
    { id: 411, title: 'Munnar Tea Plantation Valley', region: 'South India', price: 7400, rating: 4.6, avatar: munnarImg },
    { id: 412, title: 'Meenakshi Amman Heritage, Madurai', region: 'South India', price: 4500, rating: 4.9, avatar: maduraiImg },
    { id: 413, title: 'Ruins of Vijayanagara Empire, Hampi', region: 'South India', price: 8200, rating: 4.8, avatar: hampiImg },
    { id: 414, title: 'Ooty Toy Train Alpine Routing', region: 'South India', price: 5600, rating: 4.5, avatar: ootyTrainImg },
    { id: 415, title: 'Living Root Bridges Trail, Cherrapunji', region: 'East India', price: 11500, rating: 4.9, avatar: rootBridgesImg },
    { id: 416, title: 'Kaziranga Rhino Safari, Assam', region: 'East India', price: 14200, rating: 4.7, avatar: kazirangaImg },
    { id: 417, title: 'Tsomgo Glacial Alpine Lake, Gangtok', region: 'East India', price: 10500, rating: 4.8, avatar: tsomgoLakeImg },
    { id: 418, title: 'Sun Temple Monolith, Konark', region: 'East India', price: 6200, rating: 4.6, avatar: konarkImg },
    { id: 419, title: 'Rann of Kutch Salt Desert Whiteout', region: 'West India', price: 15400, rating: 4.7, avatar: rannOfKutchImg },
    { id: 420, title: 'Ajanta & Ellora Rock Caves, Aurangabad', region: 'West India', price: 7900, rating: 4.9, avatar: ajantaCavesImg },
    { id: 421, title: 'Jaisalmer Desert Dunes Safari', region: 'West India', price: 8800, rating: 4.8, avatar: jaisalmerImg },
    { id: 422, title: 'Gir Asiatic Lion Wildlife Tracking', region: 'West India', price: 12600, rating: 4.6, avatar: girLionImg },
    { id: 423, title: 'Palolem Beach Coastlines, Goa', region: 'West India', price: 9200, rating: 4.5, avatar: goaBeachImg },
    { id: 424, title: 'Sundarbans Mangrove Tiger Safari', region: 'East India', price: 13800, rating: 4.7, avatar: sundarbansImg },
    { id: 425, title: 'Khajuraho Chandela Temple Matrix', region: 'Central India', price: 6800, rating: 4.8, avatar: khajurahoImg },
    { id: 426, title: 'Chitrakote Horseshoe Waterfalls, Bastar', region: 'Central India', price: 7200, rating: 4.6, avatar: chitrakoteFallsImg }
  ];

  const filteredItems = activeRegion === 'All' 
    ? destinationDataset 
    : destinationDataset.filter(item => item.region === activeRegion);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Dynamic Destination Matrix</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['All', 'North India', 'South India', 'East India', 'West India', 'Central India'].map(zone => (
            <button key={zone} onClick={() => setActiveRegion(zone)} style={{ padding: '6px 14px', borderRadius: '15px', border: 'none', backgroundColor: activeRegion === zone ? '#2b6cb0' : '#edf2f7', color: activeRegion === zone ? '#fff' : '#4a5568', fontWeight: 'bold', cursor: 'pointer' }}>{zone}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
        {filteredItems.map(item => (
          <DestinationCard 
            key={item.id}
            place={item}
            onAddTrigger={addToItinerary}
            isSelected={itinerary.some(existing => existing.id === item.id)}
          />
        ))}
      </div>
    </div>
  );
};