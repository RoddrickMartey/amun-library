import { Route, Routes } from "react-router-dom"
import LoginPage from "./pages/auth/LoginPage"
import DashBoardPage from "./pages/main/DashBoardPage"
import ProtectRoute from "./routes/ProtectRoute"
import MainLayout from "./layout/MainLayout"

export function App() {
  return (
    <Routes>
      <Route element={<ProtectRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashBoardPage />} />
        </Route>
      </Route>
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}

export default App
