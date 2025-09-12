"use client";
import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import LoadingIcon from "../../../../components/LoadingIcon";
import CategoryChartModal from "./CategoryChartModal";
import { FiMaximize2 } from "react-icons/fi";

interface CategoryChartCardProps {
  data: { categoria: string; valor: number }[];
  loading: boolean;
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

const CategoryChartCard: React.FC<CategoryChartCardProps> = ({
  data,
  loading,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const total = data.reduce((sum, item) => sum + item.valor, 0);

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 flex justify-center items-center h-48">
        <LoadingIcon />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 flex justify-center items-center h-48">
        <span className="text-gray-500 text-sm">Sem dados</span>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-semibold">Gastos por Categoria</h2>
          <button
            onClick={() => setModalOpen(true)}
            className="cursor-pointer text-blue-500 text-xl hover:text-blue-700"
          >
            <FiMaximize2 />
          </button>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-2/3 h-48">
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

          <div className="w-1/3 max-h-48 overflow-y-auto text-[10px]">
            {data.map((item) => (
              <div key={item.categoria} className="flex justify-between mb-1">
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

      {modalOpen && (
        <CategoryChartModal data={data} onClose={() => setModalOpen(false)} />
      )}
    </>
  );
};

export default CategoryChartCard;
