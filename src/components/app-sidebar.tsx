import {
  BooksIcon,
  StackIcon,
  UsersIcon,
  ArrowsLeftRightIcon,
  BookmarkSimpleIcon,
  ReceiptIcon,
  ProhibitIcon,
  UserGearIcon,
} from "@phosphor-icons/react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import { useStaffStore } from "@/stores/staff"
import { Link } from "react-router-dom"
import type { Role } from "@/types/staff"

const ALL_ROLES: Role[] = [
  "BRANCH_ADMIN",
  "SENIOR_LIBRARIAN",
  "LIBRARIAN",
  "DESK_STAFF",
]

const navigation = [
  {
    title: "Catalog",
    items: [
      {
        title: "Books",
        url: "/books",
        icon: BooksIcon,
        roles: ALL_ROLES,
      },
      {
        title: "Copies",
        url: "/copies",
        icon: StackIcon,
        roles: ALL_ROLES,
      },
    ],
  },

  {
    title: "Circulation",
    items: [
      {
        title: "Members",
        url: "/members",
        icon: UsersIcon,
        roles: ALL_ROLES,
      },
      {
        title: "Loans",
        url: "/loans",
        icon: ArrowsLeftRightIcon,
        roles: ALL_ROLES,
      },
      {
        title: "Reservations",
        url: "/reservations",
        icon: BookmarkSimpleIcon,
        roles: ALL_ROLES,
      },
    ],
  },

  {
    title: "Compliance",
    items: [
      {
        title: "Fines",
        url: "/fines",
        icon: ReceiptIcon,
        roles: ALL_ROLES,
      },
      {
        title: "Bans",
        url: "/bans",
        icon: ProhibitIcon,
        roles: ALL_ROLES,
      },
    ],
  },
]

export function AppSidebar() {
  const { staff } = useStaffStore()

  if (!staff) return null

  const initials = `${staff.firstName[0]}${staff.lastName[0]}`

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BooksIcon size={22} weight="duotone" />
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold">Anum Libraries</p>
            <p className="text-xs text-muted-foreground">Management System</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navigation.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {group.items
                  .filter((item) => item.roles.includes(staff.role))
                  .map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <Link to={item.url}>
                          <item.icon size={18} />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        {/* Pushes Administration to bottom */}
        <div className="mt-auto">
          {staff.role === "BRANCH_ADMIN" && (
            <SidebarGroup>
              <SidebarGroupLabel>Administration</SidebarGroupLabel>

              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/staff">
                        <UserGearIcon size={18} />
                        <span>Staff</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </div>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-3 p-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {initials}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {staff.firstName} {staff.lastName}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              {staff.role.replaceAll("_", " ")}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              {staff.branch.name}
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
