// src/lib/axios.ts
import type { ApiResponse } from "@/types/axios"
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE_URL

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
})

// ─── Token Refresh State ───────────────────────────────────────────────────────

let isRefreshing = false
let refreshQueue: Array<{
  resolve: () => void
  reject: (err: unknown) => void
}> = []

const processQueue = (error: unknown) => {
  refreshQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve()
  )
  refreshQueue = []
}

// ─── Response Interceptor ─────────────────────────────────────────────────────

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError<ApiResponse>) => {
    const original = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
    }

    const status = error.response?.status
    const meta = error.response?.data?.meta

    const isAuthRoute = original?.url?.includes("/auth/")

    // ── Force logout: refresh failed with logout signal ──────────────────────
    if (
      isAuthRoute &&
      status === 401 &&
      meta?.logout === true &&
      !window.location.pathname.includes("/login")
    ) {
      await forceLogout()
      return Promise.reject(error)
    }

    // ── Attempt token refresh on 401 for non-auth routes ────────────────────
    if (status === 401 && !isAuthRoute && !original._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshQueue.push({
            resolve: () => resolve(api(original)),
            reject,
          })
        })
      }

      original._retry = true
      isRefreshing = true

      try {
        await api.post("/api/v1/auth/refresh")
        processQueue(null)
        return api(original)
      } catch (refreshError) {
        processQueue(refreshError)
        await forceLogout()
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

// ─── Force Logout Helper ──────────────────────────────────────────────────────

async function forceLogout() {
  try {
    await api.post("/api/v1/auth/logout")
  } catch {
    // best effort
  }
  window.location.href = "/login"
}
