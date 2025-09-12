"use client";
import React from "react";
import Image from "next/image";
import GenerateInvoiceButtons from "./GenerateInvoiceButtons";

const Header: React.FC = () => {
  return (
    <div className="relative w-full h-[80px] bg-gradient-to-r from-[#54C8F1] to-[#348AEC] flex justify-between items-center px-10 overflow-hidden">
      {/* SVGs de fundo */}
      <svg
        className="absolute bottom-0 left-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1200 400"
      >
        <path
          d="M0,200 C200,350 400,50 600,250 C800,450 1000,150 1200,300 L1200,0 L0,0 Z"
          fill="#59BCF8"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1200 400"
      >
        <path
          d="M0,200 C200,100 400,400 600,150 C800,-50 1000,350 1200,200 L1200,0 L0,0 Z"
          fill="#59BCF8"
        />
      </svg>

      {/* Logo */}
      <div className="relative z-10 flex items-center space-x-4 ml-16 leading-[1]">
        <Image src="/logo.svg" alt="Logo" width={48} height={48} />
        <span className="text-white font-bold text-[20px] ml-[-12px]">
          Invoice Analyzer
        </span>
      </div>

      {/* Botões à direita */}
      <div className="relative z-10 flex items-center space-x-4 mr-16">
        <span className="text-white text-[16px]">
          Precisa de uma fatura para testar?
        </span>
        <GenerateInvoiceButtons />
      </div>
    </div>
  );
};

export default Header;
