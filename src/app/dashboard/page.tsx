"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import TransactionsTable from "@/components/TransactionsTable";
import CategoryChartCard from "@/components/CategoryChartCard";
import AnnualSpendingCard from "@/components/AnnualSpendingCard";
import InsightsCard from "@/components/InsightsCard";
import {
  CategoriaChart,
  GeralChart,
  getGastosGerais,
  getGastosPorCategoria,
  getInsights,
  Insights,
} from "@/services/chartsService";
import UploadButton from "@/components/UploadButton";
import GenerateInvoiceButtons from "@/components/GenerateInvoiceButtons";
import { useRefresh } from "@/contexts/RefreshContext";
import LoadingIcon from "@/components/LoadingIcon";

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Todos");
  const [dataInicio, setDataInicio] = useState<string>("");
  const [dataFim, setDataFim] = useState<string>("");

  const [categorySpending, setCategorySpending] = useState<CategoriaChart[]>(
    []
  );
  const [annualSpending, setAnnualSpending] = useState<GeralChart | null>(null);
  const [insights, setInsights] = useState<Insights | null>(null);
  const [loading, setLoading] = useState(true);

  const { refresh } = useRefresh();

  const fetchCharts = async () => {
    setLoading(true);
    try {
      const categoriaFiltro = activeTab === "Todos" ? undefined : activeTab;

      const [categoriesData, geralData, insightsData] = await Promise.all([
        getGastosPorCategoria({
          categoria: categoriaFiltro,
          data_inicio: dataInicio,
          data_fim: dataFim,
        }),
        getGastosGerais({
          categoria: categoriaFiltro,
          data_inicio: dataInicio,
          data_fim: dataFim,
        }),
        getInsights({ data_inicio: dataInicio, data_fim: dataFim }),
      ]);
      setCategorySpending(categoriesData);
      setAnnualSpending(geralData);
      setInsights(insightsData);
    } catch (err) {
      console.error("Erro ao buscar dados do dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharts();
  }, [activeTab, dataInicio, dataFim, refresh]);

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
          <GenerateInvoiceButtons />
        </div>
      </div>

      <div className="flex w-full">
        <div className="w-2/3 mr-6 p-16 mt-9">
          <TransactionsTable
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            dataInicio={dataInicio}
            setDataInicio={setDataInicio}
            dataFim={dataFim}
            setDataFim={setDataFim}
          />
        </div>
        <div className="max-w-[500px] w-[40%] rounded-[10px]">
          <div className="flex justify-end pt-6 gap-4">
            <UploadButton />
            <button
              className="mt-4 h-[40px] px-6 bg-gray-300 text-white rounded-[25px] font-semibold text-[15px] cursor-not-allowed"
              disabled
            >
              Relatório
            </button>
          </div>
          <div className="flex gap-4 flex-col mt-5">
            {loading || !categorySpending.length ? (
              <LoadingIcon />
            ) : (
              <CategoryChartCard data={categorySpending} />
            )}

            {loading || !annualSpending ? (
              <LoadingIcon />
            ) : (
              <AnnualSpendingCard
                total={annualSpending.soma_total}
                meses={annualSpending.meses}
              />
            )}

            {loading || !insights ? (
              <LoadingIcon />
            ) : (
              <InsightsCard data={insights} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
