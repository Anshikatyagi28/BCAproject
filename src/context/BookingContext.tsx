import React, { createContext, useContext, useState } from 'react';

interface BookingStep {
  step: number;
  completed: boolean;
}

interface BookingData {
  carId?: string;
  pickupDate?: Date;
  returnDate?: Date;
  pickupLocation?: string;
  returnLocation?: string;
  driverDetails?: {
    name: string;
    phone: string;
    license: string;
  };
  totalPrice?: number;
}

interface BookingContextType {
  bookingData: BookingData;
  currentStep: number;
  steps: BookingStep[];
  updateBookingData: (data: Partial<BookingData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeStep: (stepNumber: number) => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookingData, setBookingData] = useState<BookingData>({});
  const [currentStep, setCurrentStep] = useState(1);
  const [steps, setSteps] = useState<BookingStep[]>([
    { step: 1, completed: false },
    { step: 2, completed: false },
    { step: 3, completed: false },
    { step: 4, completed: false },
  ]);

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const completeStep = (stepNumber: number) => {
    setSteps(prev => 
      prev.map(step => 
        step.step === stepNumber ? { ...step, completed: true } : step
      )
    );
  };

  const resetBooking = () => {
    setBookingData({});
    setCurrentStep(1);
    setSteps([
      { step: 1, completed: false },
      { step: 2, completed: false },
      { step: 3, completed: false },
      { step: 4, completed: false },
    ]);
  };

  return (
    <BookingContext.Provider value={{
      bookingData,
      currentStep,
      steps,
      updateBookingData,
      nextStep,
      prevStep,
      completeStep,
      resetBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
};