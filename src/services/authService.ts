import { AxiosError } from "axios";
import api from "./api";
import { showSuccess, showError } from "@/utils/toast";

interface LoginPayload {
  username: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

interface ApiError {
  error: string;
}

function isAxiosError<T = ApiError>(error: unknown): error is AxiosError<T> {
  return (error as AxiosError)?.isAxiosError === true;
}

export const login = async ({ username, password }: LoginPayload) => {
  try {
    const { data } = await api.post<LoginResponse>("/login", {
      username,
      password,
    });

    if (typeof window !== "undefined") {
      localStorage.setItem("invoice-analyzer-token", data.token);
    }

    showSuccess("Login realizado com sucesso!");
    return data.token; 
  } catch (err: unknown) {
    let message = "Erro inesperado ao tentar logar.";

    if (isAxiosError<{ error: string }>(err)) {
      message = err.response?.data?.error || message;
    }

    showError(message);
    throw new Error(message);
  }
};

export const logout = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("invoice-analyzer-token");
  }
};

export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("invoice-analyzer-token");
  }
  return null;
};
