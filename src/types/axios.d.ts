// src/types/axios.d.ts
import "axios"

declare module "axios" {
  interface AxiosResponse<T = ApiResponse> {
    data: T
  }
}

export interface ApiResponse<M = Record<string, string | boolean>> {
  error: string
  code: string
  meta?: M
}
