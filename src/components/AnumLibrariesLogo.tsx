import { BookOpenIcon, GraduationCapIcon } from "@phosphor-icons/react"

export function AnumLibrariesLogo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
        <BookOpenIcon size={40} weight="duotone" />
        <GraduationCapIcon
          size={18}
          weight="fill"
          className="absolute -top-1 -right-1"
        />
      </div>

      <div className="text-center">
        <h1 className="text-xl font-bold">Anum Libraries</h1>
        <p className="text-sm text-muted-foreground">
          Knowledge • Learning • Growth
        </p>
        <p className="text-sm text-muted-foreground">Staff Management Portal</p>
      </div>
    </div>
  )
}
