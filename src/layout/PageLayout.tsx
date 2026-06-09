import MainHeader from "@/components/MainHeader"
import { Outlet } from "react-router-dom"
import library_bg from "@/assets/image/library_bg.jpg"

function PageLayout() {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${library_bg})` }}
    >
      <div className="absolute inset-0 bg-black/50 blur-xl" />
      <div className="relative z-10">
        <MainHeader />
        <Outlet />
      </div>
    </section>
  )
}

export default PageLayout
