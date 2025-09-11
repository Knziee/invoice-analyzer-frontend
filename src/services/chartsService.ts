import api from "./api";

export interface CategoriaChart {
  categoria: string;
  valor: number;
  percentual: number;
}

export interface MesGasto {
  mes: string;
  valor: number;
}

export interface GeralChart {
  meses: MesGasto[];
  soma_total: number;
}

export interface GastoResumo {
  descricao: string;
  valor: number;
}

export interface Insights {
  maior_categoria: string | null;
  maior_categoria_valor: number;
  media_semanal: number;
  maior_gasto: GastoResumo | null;
  menor_gasto: GastoResumo | null;
  dia_maior_gasto_media: number | null;
}

export interface ChartFilters {
  categoria?: string;
  data_inicio?: string; // YYYY-MM-DD
  data_fim?: string; // YYYY-MM-DD
}

export const getGastosPorCategoria = async (
  filters?: ChartFilters
): Promise<CategoriaChart[]> => {
  const { data } = await api.get<CategoriaChart[]>("/charts/categoria", {
    params: filters,
  });
  return data;
};

export const getGastosGerais = async (
  filters?: ChartFilters
): Promise<GeralChart> => {
  const { data } = await api.get<GeralChart>("/charts/geral", {
    params: filters,
  });
  return data;
};

export const getInsights = async (
  filters?: ChartFilters
): Promise<Insights> => {
  const { data } = await api.get<Insights>("/charts/insights", {
    params: filters,
  });
  return data;
};
