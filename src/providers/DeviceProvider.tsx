'use client';

import { createContext, useContext, ReactNode } from 'react';

type DeviceType = 'mobile' | 'tablet' | 'desktop';

interface DeviceContextValue {
  deviceType: DeviceType;
  isMobile: boolean;
  isDesktop: boolean;
}

const DeviceContext = createContext<DeviceContextValue>({
  deviceType: 'desktop',
  isMobile: false,
  isDesktop: true,
});

export function DeviceProvider({
  deviceType,
  children,
}: {
  deviceType: DeviceType;
  children: ReactNode;
}) {
  const value: DeviceContextValue = {
    deviceType,
    isMobile: deviceType === 'mobile',
    isDesktop: deviceType === 'desktop',
  };
  return (
    <DeviceContext.Provider value={value}>
      {children}
    </DeviceContext.Provider>
  );
}

export const useDevice = () => useContext(DeviceContext);
