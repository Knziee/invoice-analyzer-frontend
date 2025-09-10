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

interface AnnualSpendingCardProps {
  total: number;
  meses: { mes: string; valor: number }[];
}

const AnnualSpendingCard: React.FC<AnnualSpendingCardProps> = ({
  total,
  meses,
}) => {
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
