"use client";
import React, { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { formatDateBR } from "@/utils/formatDate";
import { parseCurrencyInput, formatCurrencyBR } from "@/utils/currency";
import {
  getTransactions,
  deleteTransaction,
  getCategories,
  TransactionFilters,
} from "@/services/transactionService";
import { showError, showSuccess } from "@/utils/toast";
import { useRefresh } from "@/contexts/RefreshContext";
import LoadingIcon from "../../../components/LoadingIcon";

interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  data: string;
  categoria: string;
}

interface TransactionsTableProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  dataInicio: string;
  setDataInicio: (date: string) => void;
  dataFim: string;
  setDataFim: (date: string) => void;
}

interface TransactionsTableProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  dataInicio: string;
  setDataInicio: (date: string) => void;
  dataFim: string;
  setDataFim: (date: string) => void;
}

const TransactionsTable: React.FC<TransactionsTableProps> = ({
  activeTab,
  setActiveTab,
  dataInicio,
  setDataInicio,
  dataFim,
  setDataFim,
}) => {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [valorMin, setValorMin] = useState<number | string>("");
  const [valorMax, setValorMax] = useState<number | string>("");
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const { refresh, triggerRefresh } = useRefresh();

  const fetchTransacoes = async () => {
    setLoading(true);
    try {
      const filters: TransactionFilters = {};
      if (activeTab !== "Todos") filters.categoria = activeTab;
      filters.valor_min = typeof valorMin === "number" ? valorMin : undefined;
      filters.valor_max = typeof valorMax === "number" ? valorMax : undefined;
      if (dataInicio) filters.data_inicio = dataInicio;
      if (dataFim) filters.data_fim = dataFim;
      if (search) filters.busca = search;

      const data = await getTransactions(filters);
      const formatted: Transacao[] = data.length
        ? data.map((t) => ({
            id: t.id || 0,
            descricao: t.descricao || "",
            valor: t.valor || 0,
            data: t.data || "",
            categoria: t.categoria || "",
          }))
        : [];

      setTransacoes(formatted);
    } catch (err) {
      console.error("Erro ao buscar transações:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategorias = async () => {
    try {
      const data = await getCategories();
      setCategorias(["Todos", ...data]);
    } catch (err) {
      console.error("Erro ao buscar categorias:", err);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, [refresh]);

  useEffect(() => {
    fetchTransacoes();
  }, [activeTab, valorMin, valorMax, dataInicio, dataFim, search, refresh]);

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja deletar essa transação?")) return;
    try {
      await deleteTransaction(id);
      setTransacoes(transacoes.filter((t) => t.id !== id));
      showSuccess("Transação deletada com sucesso!");
      triggerRefresh();
    } catch (err) {
      console.error("Erro ao deletar transação:", err);
      showError("Transação deletada com sucesso!");
    }
  };

  return (
    <div className="w-full">
      <div className="flex mb-0 overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100">
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`cursor-pointer relative px-6 py-2 text-sm font-semibold rounded-t-lg transition 
              ${
                activeTab === cat
                  ? "bg-white text-blue-600 shadow-md z-10"
                  : "bg-blue-100 ml-[-4px] text-gray-500 hover:bg-blue-200"
              }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-[36px] w-[260px] px-3 rounded-[25px] border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED]"
            />
            <input
              type="text"
              placeholder="Valor mín."
              value={valorMin ? formatCurrencyBR(valorMin.toString()) : ""}
              onChange={(e) => setValorMin(parseCurrencyInput(e.target.value))}
              className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED] w-[120px]"
            />
            <input
              type="text"
              placeholder="Valor máx."
              value={valorMax ? formatCurrencyBR(valorMax.toString()) : ""}
              onChange={(e) => setValorMax(parseCurrencyInput(e.target.value))}
              className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED] w-[120px]"
            />
            <div className="relative">
              <label className="absolute -top-4 left-0 text-xs text-gray-500">
                Data mín.
              </label>
              <input
                type="date"
                className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED]"
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
              />
            </div>

            <div className="relative">
              <label className="absolute -top-4 left-0 text-xs text-gray-500">
                Data máx.
              </label>
              <input
                type="date"
                className="h-[36px] px-3 rounded-md border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-[#368EED]"
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
              />
            </div>
          </div>

          <button
            className="mt-4 h-[40px] px-6 bg-gray-300 text-white rounded-[25px] font-semibold text-[15px] cursor-not-allowed"
            disabled
          >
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
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-8">
                    <LoadingIcon />
                  </td>
                </tr>
              ) : transacoes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-gray-500">
                    Nenhuma transação encontrada
                  </td>
                </tr>
              ) : (
                transacoes.map((t, i) => (
                  <tr
                    key={t.id}
                    className={`text-sm transition ${
                      i % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50`}
                  >
                    <td className="p-3 text-gray-700 font-medium">#{t.id}</td>
                    <td className="p-3">{t.descricao}</td>
                    <td className="p-3">R$ {t.valor.toFixed(2)}</td>
                    <td className="p-3">{formatDateBR(t.data)}</td>
                    <td className="p-3">{t.categoria}</td>
                    <td className="p-3 flex justify-center space-x-3">
                      <button className="disabled p-1 text-gray-400 cursor-not-allowed opacity-40">
                        <FiEdit2 size={18} />
                      </button>
                      <button
                        className="cursor-pointer p-1 text-red-500 hover:text-red-700"
                        onClick={() => handleDelete(t.id)}
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsTable;
