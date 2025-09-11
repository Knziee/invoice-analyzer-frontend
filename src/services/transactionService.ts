import api from "./api";

export interface Transaction {
  id?: number;
  data: string; // 'YYYY-MM-DD'
  descricao: string;
  valor: number;
  categoria?: string;
}

export interface TransactionFilters {
  categoria?: string;
  data_inicio?: string; // 'YYYY-MM-DD'
  data_fim?: string; // 'YYYY-MM-DD'
  valor_min?: number;
  valor_max?: number;
  busca?: string;
}

export const getTransactions = async (
  filters?: TransactionFilters
): Promise<Transaction[]> => {
  const { data } = await api.get<Transaction[]>("/transacoes", {
    params: filters,
  });
  return data;
};

export const getCategories = async (): Promise<string[]> => {
  const { data } = await api.get<{ categorias: string[] }>("/categorias");
  return data.categorias;
};

export const createTransaction = async (
  transaction: Transaction
): Promise<Transaction> => {
  const { data } = await api.post<{ transacao: Transaction }>(
    "/transacoes",
    transaction
  );
  return data.transacao;
};

export const updateTransaction = async (
  id: number,
  transaction: Partial<Transaction>
): Promise<void> => {
  await api.put(`/transacoes/${id}`, transaction);
};

export const deleteTransaction = async (id: number): Promise<void> => {
  await api.delete(`/transacoes/${id}`);
};

