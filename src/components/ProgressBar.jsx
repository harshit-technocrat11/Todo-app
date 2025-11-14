import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

export default function ProgressBar({ value }) {
  
  console.log(value)
  if ( value===50 || value ===100 ){
    window.alert(`well done soldier , ${value}% completed`)
  }
  return (
    <div className="w-full px-4">
      <div className="bg-blue-200 dark:bg-dark-3 relative h-4 w-full rounded-2xl">
        <div
          className={`bg-green-500 absolute top-0 left-0 flex h-full  items-center justify-center rounded-2xl text-xs  text-black font-bold p-2 transition-all duration-500`} style={{width:`${value}%`}}
        >
          {value}%
        </div>
      </div>
    </div>
  );
}
