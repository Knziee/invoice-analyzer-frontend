"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import LoadingIcon from "../../../../components/LoadingIcon";

interface AnnualSpendingCardProps {
  total?: number;
  meses?: { mes: string; valor: number }[];
  loading?: boolean;
}

const AnnualSpendingCard: React.FC<AnnualSpendingCardProps> = ({
  total,
  meses,
  loading,
}) => {
  if (loading) {
    return (
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 flex justify-center items-center h-40">
        <LoadingIcon />
      </div>
    );
  }

  if (!total || !meses || meses.length === 0) {
    return (
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 flex justify-center items-center h-40">
        <span className="text-gray-500 text-sm">Sem dados</span>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Visão Geral</h2>
      <p className="mb-4 text-gray-700 font-medium">
        Total no ano: R$ {total.toFixed(2)}
      </p>

      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={meses}
            margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
          >
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value: number) => `R$ ${value.toFixed(2)}`} />
            <Bar dataKey="valor" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnnualSpendingCard;
