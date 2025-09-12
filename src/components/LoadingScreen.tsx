"use client";
import React from "react";
import Logo from "./Logo";

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex items-center justify-center w-[500px] h-[500px] rounded-full bg-[#54C8F1] animate-bounce [animation-duration:1s]">
        <Logo />
      </div>
    </div>
  );
};

export default LoadingScreen;
