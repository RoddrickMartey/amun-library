import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import PageLayout from "./PageLayout"

function MainLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1">
        <PageLayout />
      </main>
    </SidebarProvider>
  )
}

export default MainLayout
