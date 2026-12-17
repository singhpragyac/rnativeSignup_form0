import {z} from "zod"

export const signUpSchema = z.object({
    email: z.email("Enter a valid email"),
    password: z.string().min(6, "password must be at least 6 charachters"),
    confirmPassword: z.string().min(1, "Please confirm your password")
})
.refine((data) =>data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});