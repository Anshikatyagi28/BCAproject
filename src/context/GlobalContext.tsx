// src/context/GlobalContext.tsx
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// ✅ Types for backend data
interface Stat {
  label: string;
  value: number;
  icon: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Car {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  features: { seats: number; fuel: string; transmission: string };
  available: boolean;
}

interface GlobalContextProps {
  stats: Stat[];
  features: Feature[];
  featuredCars: Car[];
  loading: boolean;
  error: string | null;
}

// ✅ Create context
const GlobalContext = createContext<GlobalContextProps | undefined>(undefined);

// ✅ Hook for easy access
export const useGlobalData = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalData must be used within GlobalProvider');
  }
  return context;
};

// ✅ Provider to wrap entire app
export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [stats, setStats] = useState<Stat[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [featuredCars, setFeaturedCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ⚡ Replace with your real backend API endpoints
        const [statsRes, featuresRes, carsRes] = await Promise.all([
          fetch('/api/stats'),
          fetch('/api/features'),
          fetch('/api/cars/featured'),
        ]);

        if (!statsRes.ok || !featuresRes.ok || !carsRes.ok) {
          throw new Error('Failed to fetch data from backend');
        }

        const statsData = await statsRes.json();
        const featuresData = await featuresRes.json();
        const carsData = await carsRes.json();

        setStats(statsData);
        setFeatures(featuresData);
        setFeaturedCars(carsData);
      } catch (err: any) {
        setError(err.message || 'Something went wrong while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <GlobalContext.Provider value={{ stats, features, featuredCars, loading, error }}>
      {children}
    </GlobalContext.Provider>
  );
};
