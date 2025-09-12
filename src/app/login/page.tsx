import React from "react";
import BackgroundWaves from "@/app/login/components/BackgroundWaves";
import Logo from "@/components/Logo";
import LoginCard from "@/app/login/components/LoginCard";

const LoginPage: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#348AEC] to-[#54C8F1]">
      <BackgroundWaves />

      <div className="flex w-full h-screen px-12">
        <div className="flex-2 flex justify-center items-center">
          <Logo />
        </div>
        <div className="flex-1 flex justify-center items-center">
          <LoginCard />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
