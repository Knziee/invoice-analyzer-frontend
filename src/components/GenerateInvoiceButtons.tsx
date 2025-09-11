"use client";
import React, { useState } from "react";
import {
  generatePDFInvoice,
  generateCSVInvoice,
} from "@/services/uploadService";
import { showSuccess } from "@/utils/toast";
import { FiFileText } from "react-icons/fi";

const GenerateInvoiceButtons: React.FC = () => {
  const [loading, setLoading] = useState<"pdf" | "csv" | null>(null);

  const handleDownload = async (type: "pdf" | "csv") => {
    setLoading(type);
    try {
      let blob: Blob;
      let filename: string;

      if (type === "pdf") {
        blob = await generatePDFInvoice();
        filename = "fatura.pdf";
      } else {
        blob = await generateCSVInvoice();
        filename = "fatura.csv";
      }

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      window.URL.revokeObjectURL(url);
      showSuccess("Arquivo gerado com sucesso!");
    } catch (err) {
      console.error("Erro ao gerar arquivo:", err);
      errorSuccess("Erro ao gerar arquivo.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleDownload("pdf")}
        disabled={loading !== null}
        className={`cursor-pointer h-[30px] px-4 rounded-[25px] font-semibold transition flex items-center gap-2 justify-center ${
          loading === "pdf"
            ? "bg-gray-200 text-gray-500"
            : "bg-white text-[#49A1E8] hover:bg-gray-100"
        }`}
      >
        <FiFileText size={16} />
        {loading === "pdf" ? "Gerando PDF..." : "Gerar PDF"}
      </button>

      <button
        onClick={() => handleDownload("csv")}
        disabled={loading !== null}
        className={`cursor-pointer h-[30px] px-4 rounded-[25px] font-semibold transition flex items-center gap-2 justify-center ${
          loading === "csv"
            ? "bg-gray-200 text-gray-500"
            : "bg-white text-[#49A1E8] hover:bg-gray-100"
        }`}
      >
        <FiFileText size={16} />
        {loading === "csv" ? "Gerando CSV..." : "Gerar CSV"}
      </button>
    </div>
  );
};

export default GenerateInvoiceButtons;
function errorSuccess(arg0: string) {
 throw new Error("Function not implemented.");
}

