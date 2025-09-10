"use client";
import React from "react";
import Image from "next/image";

const Logo: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <Image src="/logo.svg" alt="Logo" width={160} height={160} />
      <h1 className="text-white font-bold text-[40px] font-inter mt-2 text-center leading-[1]">
        <span>INVOICE</span>
        <br />
        <span>ANALYZER</span>
      </h1>
    </div>
  );
};

export default Logo;
