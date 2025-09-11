import toast, { ToastOptions } from "react-hot-toast";

const SuccessOptions: ToastOptions = {
  position: "top-center",
  duration: 4000,
  style: {
    borderRadius: "8px",
    padding: "12px 16px",
    background: "#4CAF50",
    color: "#fff",
    fontWeight: 500,
    marginTop: "80px",
  },
};
const ErrorOptions: ToastOptions = {
  position: "top-center",
  duration: 4000,
  style: {
    borderRadius: "8px",
    padding: "12px 16px",
    background: "#F44336",
    color: "#fff",
    fontWeight: 500,
    marginTop: "80px",
  },
};
export const showSuccess = (message: string) =>
  toast.success(message, SuccessOptions);
export const showError = (message: string) => toast.error(message, ErrorOptions);
