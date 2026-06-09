import type { Staff } from "@/types/staff"
import { api } from "../lib/axios"

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ staff: Staff }>("/auth/login", { email, password }),
}
