import {email, z} from  "zod"

export const logInSchema = z.object({
    email: z.email("Enter a valid email"),
    password: z.string().min(1, "Password is required")
});