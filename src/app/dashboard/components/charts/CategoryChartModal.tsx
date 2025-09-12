"use client";
import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface CategoryChartModalProps {
  data: { categoria: string; valor: number }[];
  onClose: () => void;
}

const COLORS = [
  "#368EED",
  "#490E2A",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884D8",
  "#82ca9d",
  "#d0ed57",
  "#a28fd0",
  "#f28c8c",
  "#8cdbf2",
  "#f2d18c",
  "#b6f28c",
  "#8cf2e0",
  "#f28cf2",
  "#f28caa",
  "#c0c0c0",
  "#d08c4d",
  "#4dd0d0",
  "#d04dd0",
  "#4dd04d",
];

const CategoryChartModal: React.FC<CategoryChartModalProps> = ({
  data,
  onClose,
}) => {
  const total = data.reduce((sum, item) => sum + item.valor, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-3/4 max-w-4xl p-6 relative">
        <button
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-4">
          Gastos por Categoria - Detalhado
        </h2>

        <div className="flex items-start gap-6">
          <div className="w-2/3 h-96">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="valor"
                  nameKey="categoria"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  fill="#8884d8"
                  labelLine={false}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  label={({ name, percent }: any) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  style={{ fontSize: 12 }}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-modal-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `R$ ${value.toFixed(2)}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="w-1/3 max-h-96 overflow-y-auto text-[12px]">
            {data.map((item) => (
              <div key={item.categoria} className="flex justify-between mb-2">
                <span>{item.categoria}</span>
                <span>
                  R$ {item.valor.toFixed(2)} (
                  {((item.valor / total) * 100).toFixed(1)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryChartModal;
