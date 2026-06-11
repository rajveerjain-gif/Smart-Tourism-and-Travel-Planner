import React, { createContext, useState, useContext, useEffect } from 'react';

const TravelContext = createContext();

export const TravelProvider = ({ children }) => {
  const [itinerary, setItinerary] = useState(() => {
    const cachedData = localStorage.getItem('bharatYatraItinerary');
    return cachedData ? JSON.parse(cachedData) : [];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('bharatYatraTheme');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const [userProfile, setUserProfile] = useState({
    name: 'Customer',
    role: 'VIP_EXPLORER',
    isAuthenticated: true
  });

  useEffect(() => {
    localStorage.setItem('bharatYatraItinerary', JSON.stringify(itinerary));
  }, [itinerary]);

  useEffect(() => {
    localStorage.setItem('bharatYatraTheme', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const addToItinerary = (destination) => {
    setItinerary((prev) => {
      const exists = prev.find(item => item.id === destination.id);
      if (exists) return prev;
      return [...prev, destination];
    });
  };

  const removeFromItinerary = (id) => {
    setItinerary((prev) => prev.filter(item => item.id !== id));
  };

  const wipeItinerary = () => setItinerary([]);
  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const totalSelectedPlaces = itinerary.length;
  const baseTripCost = itinerary.reduce((acc, curr) => acc + curr.price, 0);
  const gstTaxSurcharge = Math.round(baseTripCost * 0.18);
  const aggregateTotalCost = baseTripCost + gstTaxSurcharge;

  return (
    <TravelContext.Provider value={{
      itinerary, isDarkMode, userProfile, totalSelectedPlaces, baseTripCost, gstTaxSurcharge, aggregateTotalCost,
      addToItinerary, removeFromItinerary, wipeItinerary, toggleTheme, setUserProfile
    }}>
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => useContext(TravelContext);