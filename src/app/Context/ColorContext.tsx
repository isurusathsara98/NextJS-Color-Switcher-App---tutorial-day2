'use client'
import React, { createContext, ReactNode, useEffect, useState } from 'react'

interface IColorContext {
  color: string | undefined
  toggleColor: (color: string) => void
}

const defaultValue = {
  color: 'pink',
  toggleColor: () => {}
}

export const ColorContext = createContext<IColorContext>(defaultValue);

const getColorFromLocalStorage = () => {
  if (typeof window !== 'undefined') {
    const colorState = localStorage.getItem('color')
    return colorState || 'black';
  }
};

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
  const [color, setColor] = useState<string | undefined>(getColorFromLocalStorage());
  const toggleColor = (newColor: string) => {
    setColor(newColor);
  }

  useEffect(() => {
    localStorage.setItem('color', color || 'black');
  }, [color]);

    return (
      <ColorContext.Provider value={{ color, toggleColor }}>
        {children}
      </ColorContext.Provider>
    );  
}
