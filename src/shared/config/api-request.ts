// shared/api/fetcher.ts
import type { AxiosRequestConfig } from "axios";
import api from "./api";

interface FetcherOptions {
  url: string;
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  params?: Record<string, unknown>;
  data?: unknown;
  headers?: Record<string, string>;
  options?: Omit<AxiosRequestConfig, "url" | "method" | "params" | "data" | "headers">;
}

export async function apiRequest<T = unknown>({
  url,
  method = "GET",
  params,
  data,
  headers,
  options,
}: FetcherOptions): Promise<T> {
  try {
    const response = await api.request<T>({
      url,
      method,
      params,
      data,
      headers,
      ...options,
    });
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`API Error: ${error.message}`);
    }
    throw new Error("Unknown error occurred");
  }
}
