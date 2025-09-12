"use client";
import React, { useEffect, useState } from "react";
import TransactionsTable from "@/app/dashboard/components/TransactionsTable";
import CategoryChartCard from "@/app/dashboard/components/charts/CategoryChartCard";
import AnnualSpendingCard from "@/app/dashboard/components/charts/AnnualSpendingChart";
import InsightsCard from "@/app/dashboard/components/insights/InsightsCard";
import {
  CategoriaChart,
  GeralChart,
  getGastosGerais,
  getGastosPorCategoria,
  getInsights,
  Insights,
} from "@/services/chartsService";
import UploadButton from "@/app/dashboard/components/UploadButton";
import { useRefresh } from "@/contexts/RefreshContext";
import Header from "@/components/Header";

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("Todos");
  const [dataInicio, setDataInicio] = useState<string>("");
  const [dataFim, setDataFim] = useState<string>("");

  const [categorySpending, setCategorySpending] = useState<CategoriaChart[]>(
    []
  );
  const [annualSpending, setAnnualSpending] = useState<GeralChart | null>(null);
  const [insights, setInsights] = useState<Insights | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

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
      <Header />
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
            <CategoryChartCard data={categorySpending} loading={loading} />
            <AnnualSpendingCard
              total={annualSpending?.soma_total}
              meses={annualSpending?.meses}
              loading={loading}
            />
            <InsightsCard data={insights} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
