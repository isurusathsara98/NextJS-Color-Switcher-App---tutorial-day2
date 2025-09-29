'use client'

import React, { useContext, useEffect, useState } from 'react'
import { ColorContext } from '../Context/ColorContext';

function ColorSetter() {
    const { color, toggleColor } = useContext(ColorContext);
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div>Loading...</div>;
    }
  return (
    <div className={`${color === 'red' ? 'bg-red-500' : ''}
     ${color === 'green' ? 'bg-green-500' : ''} 
     ${color === 'blue' ? 'bg-blue-500' : ''}  h-full w-full flex items-center justify-center gap-5 transition-colors duration-500 ease-in-out`}>
      <button className={`bg-white p-10 rounded-md`} onClick={() => toggleColor('red')}>Red</button>
      <button className={`bg-white p-10 rounded-md`} onClick={() => toggleColor('green')}>Green</button>
      <button className={`bg-white p-10 rounded-md`} onClick={() => toggleColor('blue')}>Blue</button>
    </div>
  )
}

export default ColorSetter
