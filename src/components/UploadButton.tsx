import React, { useRef } from "react";
import { uploadCSV, uploadPDF } from "@/services/uploadService";
import { showError, showSuccess } from "@/utils/toast";
import { FiUpload } from "react-icons/fi";
import { useRefresh } from "@/contexts/RefreshContext";

const UploadButton: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { triggerRefresh } = useRefresh();

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase();

    try {
      if (ext === "csv") {
        await uploadCSV(file);
        showSuccess("CSV enviado com sucesso!");
      } else if (ext === "pdf") {
        const res = await uploadPDF(file);
        showSuccess(
          `PDF enviado com sucesso! ${
            res.transacoes_processadas || 0
          } transações processadas.`
        );
        triggerRefresh();
      } else {
        showError("Tipo de arquivo não suportado!");
      }
    } catch (err) {
      console.error(err);
      showError("Erro ao enviar arquivo.");
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.pdf"
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        onClick={handleClick}
        className="cursor-pointer mt-4 h-[40px] px-6 bg-[#368EED] text-white rounded-[25px] font-semibold text-[15px] hover:bg-[#2d7bd6] transition flex items-center gap-2 justify-center"
      >
        <FiUpload size={18} />
        Upload CSV/PDF
      </button>
    </>
  );
};

export default UploadButton;
