"use client";
import React from "react";

const BackgroundWaves: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-[600px] overflow-hidden z-0">
      <svg
        className="absolute top-0 left-0 w-full h-full opacity-50"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1200 400"
      >
        <path
          d="M0,200 
             C200,350 400,50 600,250 
             C800,450 1000,150 1200,300 
             L1200,0 L0,0 Z"
          fill="#59BCF8"
        />
      </svg>

      <svg
        className="absolute top-0 left-0 w-full h-full opacity-50"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1200 400"
      >
        <path
          d="M0,200 
             C200,100 400,400 600,150 
             C800,-50 1000,350 1200,200 
             L1200,0 L0,0 Z"
          fill="#59BCF8"
        />
      </svg>
    </div>
  );
};

export default BackgroundWaves;
