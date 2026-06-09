import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { z } from "zod"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { AnumLibrariesLogo } from "@/components/AnumLibrariesLogo"
import {
  EnvelopeIcon,
  InfoIcon,
  PasswordIcon,
  SpinnerIcon,
} from "@phosphor-icons/react"
import { authApi } from "@/api/authApi"
import { useNavigate } from "react-router-dom"
import library_bg from "@/assets/image/library_bg.jpg"
import { isAxiosError } from "axios"
import { useStaffStore } from "@/stores/staff"
import { useState } from "react"

const loginSchema = z.object({
  email: z
    .email("Invalid email address")
    .trim()
    .toLowerCase()
    .min(1, "Email is required"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters long"),
})

type LoginInput = z.infer<typeof loginSchema>

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  })
  const [showPassword, setShowPassword] = useState(false)
  const { setStaff } = useStaffStore()
  const navigate = useNavigate()
  const onSubmit = async (data: LoginInput) => {
    try {
      const res = await authApi.login(data.email, data.password)
      setStaff(res.data.staff)
      toast.success("Login successful")
      navigate("/")
    } catch (error) {
      if (isAxiosError(error)) {
        console.error("Login error:", error.response?.data)
        const message = error.response?.data?.error || "Failed to login"
        toast.error(message)
      } else {
        console.error("Unexpected error:", error)
        toast.error("An unexpected error occurred")
      }
    }
  }

  return (
    <main
      className="relative flex h-screen w-full items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: `url(${library_bg})` }}
    >
      <div className="absolute inset-0 bg-black/50 blur-2xl" />

      <Card className="relative z-10 w-full max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader>
            <AnumLibrariesLogo />
            <CardDescription>Sign in to continue.</CardDescription>
          </CardHeader>

          <CardContent className="my-4 space-y-4">
            <div>
              <InputGroup>
                <InputGroupAddon>
                  <EnvelopeIcon size={20} />
                </InputGroupAddon>

                <InputGroupInput
                  type="email"
                  placeholder="Email"
                  {...register("email")}
                  disabled={isSubmitting}
                />
              </InputGroup>

              {errors.email && (
                <p className="mt-1 flex items-center text-xs text-destructive italic">
                  <InfoIcon className="mr-1 inline-block" size={16} />
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <InputGroup>
                <InputGroupAddon>
                  <PasswordIcon size={20} />
                </InputGroupAddon>

                <InputGroupInput
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  {...register("password")}
                  disabled={isSubmitting}
                />
                <InputGroupAddon
                  className="cursor-pointer text-primary select-none"
                  align="inline-end"
                  onClick={() => setShowPassword((prev) => !prev)}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </InputGroupAddon>
              </InputGroup>

              {errors.password && (
                <p className="mt-1 flex items-center text-xs text-destructive italic">
                  <InfoIcon className="mr-1 inline-block" size={16} />
                  {errors.password.message}
                </p>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-2">
            <Button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="w-full"
            >
              {isSubmitting ? "Logging in..." : "Login"}
              {isSubmitting && (
                <SpinnerIcon className="animate-spin" size={18} />
              )}
            </Button>
            <div className="flex justify-end">
              <Button type="button" variant="link" disabled={isSubmitting}>
                Forgot password?
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </main>
  )
}

export default LoginPage
