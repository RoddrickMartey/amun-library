export type Staff = {
  firstName: string
  lastName: string
  email: string
  role: Role
  mustChangePassword: boolean
  branch: {
    name: string
    town: string
  }
}

export type Role =
  | "BRANCH_ADMIN"
  | "SENIOR_LIBRARIAN"
  | "LIBRARIAN"
  | "DESK_STAFF"
