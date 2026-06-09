import { SidebarTrigger } from "@/components/ui/sidebar"
import { useStaffStore } from "@/stores/staff"

function MainHeader() {
  const { staff } = useStaffStore()
  return (
    <header className="z-20 flex h-16 items-center border-b bg-background/80 px-4 backdrop-blur-sm">
      {/* Left */}
      <div className="flex items-center gap-3">
        <SidebarTrigger />

        <div>
          <h1>{staff?.branch.name}</h1>
          <p>{staff?.branch.town}</p>
        </div>
      </div>

      {/* Right */}
      <div className="ml-auto flex items-center gap-4">
        {/* Network status */}

        {/* User avatar */}

        {/* User menu */}
      </div>
    </header>
  )
}

export default MainHeader
