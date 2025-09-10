"use client";
import React, { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const mockCategories = [
  "Todos",
  "Alimentação",
  "Transporte",
  "Saúde",
  "Educação",
  "Lazer",
  "Compras",
  "Serviços",
];

const mockTransactions = [
  {
    id: 1,
    descricao: "Supermercado Carrefour",
    valor: 230.5,
    data: "2025-09-01",
    categoria: "Alimentação",
  },
  {
    id: 2,
    descricao: "Uber corrida",
    valor: 32.9,
    data: "2025-09-02",
    categoria: "Transporte",
  },
  {
    id: 3,
    descricao: "Plano de saúde",
    valor: 450,
    data: "2025-09-03",
    categoria: "Saúde",
  },
  {
    id: 4,
    descricao: "Netflix",
    valor: 55.9,
    data: "2025-09-05",
    categoria: "Lazer",
  },
  {
    id: 5,
    descricao: "Faculdade Estácio",
    valor: 890,
    data: "2025-09-06",
    categoria: "Educação",
  },
  {
    id: 6,
    descricao: "Roupas Renner",
    valor: 320,
    data: "2025-09-07",
    categoria: "Compras",
  },
  {
    id: 7,
    descricao: "Manutenção PC",
    valor: 250,
    data: "2025-09-08",
    categoria: "Serviços",
  },
  {
    id: 8,
    descricao: "Restaurante Outback",
    valor: 180,
    data: "2025-09-09",
    categoria: "Alimentação",
  },
];

const TransactionsTable: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Todos");

  const filteredTransactions =
    activeTab === "Todos"
      ? mockTransactions
      : mockTransactions.filter((t) => t.categoria === activeTab);

  return (
    <div className="w-full">
      <div className="flex mb-0 overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100">
        {mockCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`relative px-6 py-2 text-sm font-semibold rounded-t-lg transition 
        ${
          activeTab === cat
            ? "bg-white text-blue-600 shadow-md z-10"
            : "bg-blue-100 ml-[-4px] text-gray-500 hover:bg-gray-200"
        }`}
          >
            {cat}
            <span
              className={`absolute top-0 right-0 w-[20px] h-full bg-inherit transform origin-top-left skew-x-[20deg]`}
            />
          </button>
        ))}
      </div>
      <div className="bg-white p-4 rounded-b-lg shadow-md border border-gray-200 border-t-0">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center space-x-3 flex-wrap mt-4">
            <input
              type="text"
              placeholder="Pesquisar..."
              className="h-[36px] w-[260px] px-3 rounded-[25px] border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED]"
            />
            <input
              type="number"
              placeholder="Valor mín."
              className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED] w-[120px]"
            />
            <input
              type="number"
              placeholder="Valor máx."
              className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED] w-[120px]"
            />
            <div className="relative">
              <label className="absolute -top-4 left-0 text-xs text-gray-500">
                Data mín.
              </label>
              <input
                type="date"
                className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED]"
              />
            </div>

            <div className="relative">
              <label className="absolute -top-4 left-0 text-xs text-gray-500">
                Data máx.
              </label>
              <input
                type="date"
                className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED]"
              />
            </div>
          </div>
          <button className="mt-4 h-[40px] px-6 bg-[#368EED] text-white rounded-[25px] font-semibold text-[15px] hover:bg-[#2d7bd6] transition">
            Criar Transação
          </button>
        </div>

        <div className="overflow-hidden rounded-lg shadow-sm overflow-y-auto max-h-[500px]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#368EED] text-left text-sm font-semibold text-white">
                <th className="p-3">ID</th>
                <th className="p-3">Descrição</th>
                <th className="p-3">Valor</th>
                <th className="p-3">Data</th>
                <th className="p-3">Categoria</th>
                <th className="p-3 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t, i) => (
                <tr
                  key={t.id}
                  className={`text-sm transition ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50`}
                >
                  <td className="p-3 text-gray-700 font-medium">#{t.id}</td>
                  <td className="p-3">{t.descricao}</td>
                  <td className="p-3">R$ {t.valor.toFixed(2)}</td>
                  <td className="p-3">{t.data}</td>
                  <td className="p-3">{t.categoria}</td>
                  <td className="p-3 flex justify-center space-x-3">
                    <button className="p-1 text-blue-500 hover:text-blue-700">
                      <FiEdit2 size={18} />
                    </button>
                    <button className="p-1 text-red-500 hover:text-red-700">
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsTable;
