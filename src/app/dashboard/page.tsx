"use client";
import React from "react";
import Image from "next/image";
import TransactionsTable from "@/components/TransactionsTable";
import CategoryChartCard from "@/components/CategoryChartCard";
import AnnualSpendingCard from "@/components/AnnualSpendingCard";
import InsightsCard from "@/components/InsightsCard";

const mockCategorySpending = [
  { categoria: "padaria", valor: 120 },
  { categoria: "farmacia", valor: 300 },
  { categoria: "transporte", valor: 250 },
  { categoria: "delivery", valor: 400 },
  { categoria: "mercado", valor: 550 },
  { categoria: "assinaturas", valor: 180 },
  { categoria: "compras", valor: 600 },
  { categoria: "carro", valor: 320 },
  { categoria: "games", valor: 220 },
  { categoria: "restaurante", valor: 450 },
  { categoria: "bebidas", valor: 200 },
  { categoria: "saude", valor: 350 },
  { categoria: "educacao", valor: 400 },
  { categoria: "hobbies", valor: 150 },
  { categoria: "roupas", valor: 270 },
  { categoria: "eletronicos", valor: 500 },
  { categoria: "viagem", valor: 800 },
  { categoria: "presentes", valor: 120 },
  { categoria: "pet", valor: 90 },
  { categoria: "telefonia", valor: 230 },
  { categoria: "internet", valor: 180 },
  { categoria: "seguro", valor: 310 },
  { categoria: "impostos", valor: 400 },
  { categoria: "outros", valor: 220 },
];

const mockAnnualSpending = {
  total: 15000,
  meses: [
    { mes: "Jan", valor: 1200 },
    { mes: "Fev", valor: 1300 },
    { mes: "Mar", valor: 1100 },
    { mes: "Abr", valor: 1400 },
    { mes: "Mai", valor: 1250 },
    { mes: "Jun", valor: 1000 },
    { mes: "Jul", valor: 1350 },
    { mes: "Ago", valor: 1450 },
    { mes: "Set", valor: 1600 },
    { mes: "Out", valor: 1300 },
    { mes: "Nov", valor: 1250 },
    { mes: "Dez", valor: 1500 },
  ],
};

const mockInsights = {
  maiorCategoria: "Alimentação",
  gastosSemanais: 750,
  maiorGastoCartao: 890,
  menorGastoCartao: 32.9,
  diaMaiorGasto: "2025-09-06",
};
const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F7FD]">
      <div className="relative w-full h-[80px] bg-gradient-to-r from-[#54C8F1] to-[#348AEC] flex justify-between items-center px-10 overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full h-full opacity-20"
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
          className="absolute bottom-0 left-0 w-full h-full opacity-30"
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

        <div className="relative z-10 flex items-center space-x-4 ml-16 leading-[1]">
          <Image src="/logo.svg" alt="Logo" width={48} height={48} />
          <span className="text-white font-bold text-[20px] ml-[-12px]">
            Invoice Analyzer
          </span>
        </div>

        <div className="relative z-10 flex items-center space-x-4 mr-16">
          <span className="text-white text-[16px]">
            Precisa de uma fatura para testar?
          </span>

          <button className="cursor-pointer h-[30px] px-4 bg-white text-[#49A1E8] rounded-[25px] font-semibold">
            Gerar PDF
          </button>
          <button className="cursor-pointer h-[30px] px-4 bg-white text-[#49A1E8] rounded-[25px] font-semibold">
            Gerar CSV
          </button>
        </div>
      </div>

      <div className="flex p-[18px]">
        <div className="w-2/3 mr-6 p-16">
          <TransactionsTable />
        </div>
        <div className="w-1/3 rounded-[10px]">
          <div className="flex justify-end px-10 pt-6 gap-4">
            <button className="mt-4 h-[40px] px-6 bg-[#368EED] text-white rounded-[25px] font-semibold text-[15px] hover:bg-[#2d7bd6] transition">
              Upload CSV/PDF
            </button>
            <button className="mt-4 h-[40px] px-6 bg-[#368EED] text-white rounded-[25px] font-semibold text-[15px] hover:bg-[#2d7bd6] transition">
              Relatório
            </button>
          </div>
          <div className="flex gap-4 flex-col mt-5">
            <CategoryChartCard data={mockCategorySpending} />
            <AnnualSpendingCard
              total={mockAnnualSpending.total}
              meses={mockAnnualSpending.meses}
            />
            <InsightsCard data={mockInsights} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
