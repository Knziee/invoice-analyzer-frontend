"use client";
import React from "react";

interface InsightsCardProps {
  data: {
    maiorCategoria: string;
    gastosSemanais: number;
    maiorGastoCartao: number;
    menorGastoCartao: number;
    diaMaiorGasto: string;
  };
}

const InsightsCard: React.FC<InsightsCardProps> = ({ data }) => {
  return (
    <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Curiosidades</h2>
      <ul className="space-y-2 text-gray-700">
        <li>💰 Categoria com maior: {data.maiorCategoria}</li>
        <li>📅 Média de gastos semanais: R$ {data.gastosSemanais.toFixed(2)}</li>
        <li>🏦 Maior gasto: R$ {data.maiorGastoCartao.toFixed(2)}</li>
        <li>🏦 Menor gasto: R$ {data.menorGastoCartao.toFixed(2)}</li>
        <li>📈 Dia onde ocorrem gastos maiores: {data.diaMaiorGasto}</li>
      </ul>
    </div>
  );
};

export default InsightsCard;
