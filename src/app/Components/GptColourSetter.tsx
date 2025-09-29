"use client";

import { useState } from "react";

export default function ColorSwitcher() {
  const [color, setColor] = useState("bg-gray-200");

  const changeColor = (newColor: string) => {
    setColor(newColor);
  };

  return (
    <div className="flex flex-col items-center h-full justify-center bg-slate-100 ">
      <h1 className="text-3xl font-bold">Day 2: Color Switcher App 🎨</h1>

      {/* Color box */}
      <div
        className={`w-64 h-64 rounded-lg shadow-lg transition-all duration-300 ${color}`}
      ></div>

      {/* Buttons */}
      <div className="flex gap-3 flex-wrap justify-center">
        <button
          onClick={() => changeColor("bg-red-500")}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-700 transition"
        >
          Red
        </button>
        <button
          onClick={() => changeColor("bg-blue-500")}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 transition"
        >
          Blue
        </button>
        <button
          onClick={() => changeColor("bg-green-500")}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700 transition"
        >
          Green
        </button>
        <button
          onClick={() => changeColor("bg-yellow-400")}
          className="px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500 transition"
        >
          Yellow
        </button>
        <button
          onClick={() => changeColor("bg-gray-200")}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-800 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
