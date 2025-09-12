"use client";
import React from "react";
import LoadingIcon from "@/components/LoadingIcon";

interface Insights {
  maior_categoria: string | null;
  maior_categoria_valor: number;
  media_semanal: number;
  maior_gasto: { descricao: string; valor: number } | null;
  menor_gasto: { descricao: string; valor: number } | null;
  dia_maior_gasto_media: number | null;
}

interface InsightsCardProps {
  data?: Insights | null;
  loading?: boolean;
}

const InsightsCard: React.FC<InsightsCardProps> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 flex justify-center items-center h-40">
        <LoadingIcon />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 flex justify-center items-center h-40">
        <span className="text-gray-500 text-sm">Sem dados</span>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Curiosidades</h2>
      <ul className="space-y-2 text-gray-700">
        <li>💰 Categoria com maior gasto: {data.maior_categoria ?? "N/A"}</li>
        <li>📅 Média de gastos semanais: R$ {data.media_semanal.toFixed(2)}</li>
        <li>
          🏦 Maior gasto:{" "}
          {data.maior_gasto
            ? `${
                data.maior_gasto.descricao
              } - R$ ${data.maior_gasto.valor.toFixed(2)}`
            : "N/A"}
        </li>
        <li>
          🏦 Menor gasto:{" "}
          {data.menor_gasto
            ? `${
                data.menor_gasto.descricao
              } - R$ ${data.menor_gasto.valor.toFixed(2)}`
            : "N/A"}
        </li>
        <li>
          📈 Dia onde ocorrem gastos maiores:{" "}
          {data.dia_maior_gasto_media ?? "N/A"}
        </li>
      </ul>
    </div>
  );
};

export default InsightsCard;
