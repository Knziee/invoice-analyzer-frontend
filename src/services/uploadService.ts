
import api from "./api";

export const uploadCSV = async (file: File): Promise<void> => {
  const formData = new FormData();
  formData.append("file", file);
  await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};


export const uploadPDF = async (
  file: File
): Promise<{ transacoes_processadas?: number }> => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post("/upload/pdf", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};


export const generatePDFInvoice = async (): Promise<Blob> => {
  const { data } = await api.get("/fatura/pdf", {
    responseType: "blob",
  });
  return data;
};


export const generateCSVInvoice = async (): Promise<Blob> => {
  const { data } = await api.get("/fatura/csv", {
    responseType: "blob",
  });
  return data;
};
