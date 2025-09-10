"use client";
import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface CategoryChartCardProps {
  data: { categoria: string; valor: number }[];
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
const CategoryChartCard: React.FC<CategoryChartCardProps> = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.valor, 0);

  return (
    <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200">
      <h2 className="text-sm font-semibold mb-4">Gastos por Categoria</h2>
      <div className="flex items-start gap-4">
        <div className="w-1/2 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="valor"
                nameKey="categoria"
                cx="50%"
                cy="50%"
                outerRadius={60}
                fill="#8884d8"
                labelLine={false}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                label={({ name, percent }: any) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                style={{ fontSize: 10 }}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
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

        <div className="w-1/2 max-h-48 overflow-y-auto">
          {data.map((item) => (
            <div
              key={item.categoria}
              className="flex justify-between mb-1 text-[10px]"
            >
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
  );
};

export default CategoryChartCard;
