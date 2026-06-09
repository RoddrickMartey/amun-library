import { useStaffStore } from "@/stores/staff"
import { Navigate, Outlet } from "react-router-dom"
import { toast } from "sonner"

function ProtectRoute() {
  const { staff } = useStaffStore()
  const isAuthenticated = !!staff

  if (!isAuthenticated) {
    toast.error("Access Denied", {
      description: "You must be logged in to access this page.",
    })
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export default ProtectRoute
