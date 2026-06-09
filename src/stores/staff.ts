// src/store/useStaffStore.ts
import { create } from "zustand"
import { persist } from "zustand/middleware"

import type { Staff } from "../types/staff"

type StaffState = {
  staff: Staff | null
  setStaff: (staff: Staff) => void
  updateStaff: (data: Partial<Staff>) => void
  clearStaff: () => void
}

export const useStaffStore = create<StaffState>()(
  persist(
    (set) => ({
      staff: null,

      setStaff: (staff) => set({ staff }),

      updateStaff: (data) =>
        set((state) => ({
          staff: state.staff ? { ...state.staff, ...data } : null,
        })),

      clearStaff: () => set({ staff: null }),
    }),
    {
      name: "anum-staff",
    }
  )
)
