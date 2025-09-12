"use client";
import React, { useEffect, useState } from "react";
import { FiMail, FiLock } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { getToken, login } from "@/services/authService";
import LoadingScreen from "@/components/LoadingScreen";

const LoginCard: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const router = useRouter();

const handleLogin = async () => {
  try {
    setLoading(true);
    const token = await login({ username: email, password });
    if (token) {
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } else {
      setLoading(false);
    }
  } catch (err) {
    console.error("Erro ao logar:", err);
    setLoading(false);
  }
};


useEffect(() => {
  const token = getToken();
  if (token) {
    router.replace("/dashboard");
  }
}, [router]);
 
  if (loading) return <LoadingScreen />;

  return (
    <div className="w-[390px] h-[460px] bg-white/20 backdrop-blur-md rounded-[50px] shadow-lg flex flex-col items-center">
      <h2 className="text-white text-[24px] font-semibold mt-[96px]">Login</h2>

      <div className="flex items-center mt-[30px] w-[80%] h-[44px] bg-white/20 rounded-[5px] shadow-[4px_4px_4px_rgba(0,0,0,0.05)] px-3">
        <FiMail className="text-white text-lg mr-2" />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-transparent flex-1 outline-none text-white placeholder-white/40 "
        />
      </div>

      <div className="flex items-center mt-4 w-[80%] h-[44px] bg-white/20 rounded-[5px] shadow-[4px_4px_4px_rgba(0,0,0,0.05)] px-3">
        <FiLock className="text-white text-lg mr-2" />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-transparent flex-1 outline-none text-white placeholder-white/40 "
        />
      </div>

      <button
        onClick={handleLogin}
        className="cursor-pointer mt-[48px] w-[80%] h-[44px] bg-white rounded-[45px] flex items-center justify-center active:scale-95 transition-transform duration-150"
      >
        <span className="text-[14px] font-semibold text-[#3C99ED]">LOGIN</span>
      </button>
    </div>
  );
};

export default LoginCard;
